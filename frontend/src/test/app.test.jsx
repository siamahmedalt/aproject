import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import App from "../App.jsx";
import RunawayNo from "../components/RunawayNo.jsx";
import Countdown from "../components/Countdown.jsx";
import ReplyForm from "../components/ReplyForm.jsx";

describe("question page", () => {
  it("asks the question with Yes and No", () => {
    render(<App />);
    expect(screen.getByLabelText("Do you")).toBeInTheDocument();
    expect(screen.getByLabelText("miss me?")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Yes" })).toBeInTheDocument();
    expect(screen.getByTestId("no-button")).toBeInTheDocument();
  });

  it("moves the No button away when the pointer reaches it", () => {
    render(<RunawayNo />);
    const before = screen.getByTestId("no-button");
    expect(before).not.toHaveClass("runaway");
    fireEvent.pointerEnter(before, { clientX: 10, clientY: 10 });
    const after = screen.getByTestId("no-button");
    expect(after).toHaveClass("runaway");
    expect(after.parentElement).toBe(document.body);
  });

  it("never accepts No, even when clicked", () => {
    render(<App />);
    fireEvent.click(screen.getByTestId("no-button"));
    expect(screen.queryByLabelText("I KNOW!!!")).not.toBeInTheDocument();
    expect(screen.getByLabelText("miss me?")).toBeInTheDocument();
  });
});

describe("yes flow", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("shows I KNOW!!! and asks about life after 1.5 seconds", async () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Yes" }));
    await act(async () => { await vi.advanceTimersByTimeAsync(1000); });
    expect(screen.getByLabelText("I KNOW!!!")).toBeInTheDocument();
    expect(screen.getByText("I missed you too!!")).toBeInTheDocument();
    expect(screen.queryByText("How's your life been lately?")).not.toBeInTheDocument();
    await act(async () => { await vi.advanceTimersByTimeAsync(1600); });
    expect(screen.getByText("How's your life been lately?")).toBeInTheDocument();
    for (const label of ["Impressively good", "Extremely good", "Good to go"]) {
      expect(screen.getByRole("button", { name: label })).toBeInTheDocument();
    }
  });

  it("ends the countdown and then asks for a reply", async () => {
    const done = vi.fn();
    render(<Countdown seconds={180} onDone={done} />);
    expect(screen.getByRole("timer")).toHaveTextContent("3:00");
    await act(async () => { await vi.advanceTimersByTimeAsync(60_000); });
    expect(screen.getByRole("timer")).toHaveTextContent("2:00");
    expect(done).not.toHaveBeenCalled();
    await act(async () => { await vi.advanceTimersByTimeAsync(120_000); });
    expect(done).toHaveBeenCalledTimes(1);
  });
});

describe("reply form", () => {
  afterEach(() => vi.restoreAllMocks());

  it("limits replies to 1,246 characters", () => {
    render(<ReplyForm />);
    const box = screen.getByLabelText("Write your reply");
    fireEvent.change(box, { target: { value: "a".repeat(1300) } });
    expect(box.value).toHaveLength(1246);
    expect(screen.getByText("1,246 / 1,246")).toBeInTheDocument();
  });

  it("sends the reply to the API", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ id: "1", message: "hi" }), { status: 201 })
    );
    render(<ReplyForm />);
    fireEvent.change(screen.getByLabelText("Write your reply"), { target: { value: "  I missed you  " } });
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: /send/i })); });
    expect(fetchMock).toHaveBeenCalledWith("/api/replies", expect.objectContaining({
      method: "POST",
      body: JSON.stringify({ message: "I missed you" }),
    }));
    expect(await screen.findByText("Your message was delivered 💌")).toBeInTheDocument();
  });

  it("shows the server error when sending fails", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ error: "Message cannot be empty" }), { status: 400 })
    );
    render(<ReplyForm />);
    fireEvent.change(screen.getByLabelText("Write your reply"), { target: { value: "x" } });
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: /send/i })); });
    expect(await screen.findByText(/Couldn't send it: Message cannot be empty/)).toBeInTheDocument();
  });

  it("does not send an empty reply", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch");
    render(<ReplyForm />);
    fireEvent.change(screen.getByLabelText("Write your reply"), { target: { value: "   " } });
    fireEvent.submit(screen.getByLabelText("Write your reply").closest("form"));
    expect(await screen.findByText("Please write something first.")).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
