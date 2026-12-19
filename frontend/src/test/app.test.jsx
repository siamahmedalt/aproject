import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import App, { LEAVE_MS } from "../App.jsx";
import Countdown from "../components/Countdown.jsx";
import LetterPage from "../components/LetterPage.jsx";
import RunawayButton from "../components/RunawayButton.jsx";

const tick = (ms) => act(async () => { await vi.advanceTimersByTimeAsync(ms); });
// advance in small steps so chained timers (each set after a render) all fire
const walk = async (ms) => { for (let t = 0; t < ms; t += 100) await tick(100); };

async function passGreeting() {
  await walk(5000);
  fireEvent.click(screen.getByRole("button", { name: "Continue" }));
  await tick(LEAVE_MS + 50);
}

describe("the story", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("greets Butterfly first and only then continues", async () => {
    render(<App />);
    expect(screen.getByText("Butterfly")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Continue" })).toBeDisabled();
    await walk(5000);
    for (const line of ["a.k.a. Tuktuki", "a.k.a. Nam Ji Hyun", "notably regarded as Bou!!"]) {
      expect(screen.getByText(line)).toBeInTheDocument();
    }
    expect(screen.getByRole("button", { name: "Continue" })).toBeEnabled();
  });

  it("walks through every page in order", async () => {
    render(<App />);
    await passGreeting();

    // Do you miss me? (No runs away, Yes continues)
    expect(screen.getByText("Do you miss me?")).toBeInTheDocument();
    fireEvent.click(screen.getByTestId("miss-no"));
    expect(screen.getByText("Do you miss me?")).toBeInTheDocument();
    fireEvent.click(screen.getByTestId("miss-yes"));
    await tick(LEAVE_MS + 50);

    // I missed you infinity → next page?
    expect(screen.getByText("infinity")).toBeInTheDocument();
    expect(screen.queryByText("Do you want to go to the next page?")).not.toBeInTheDocument();
    await tick(1600);
    expect(screen.getByText("Do you want to go to the next page?")).toBeInTheDocument();
    fireEvent.click(screen.getByTestId("next-yes"));
    await tick(LEAVE_MS + 50);

    // Did you forget me already? (Yes runs away, No continues)
    expect(screen.getByText("Did you forget me already?")).toBeInTheDocument();
    fireEvent.click(screen.getByTestId("forget-yes"));
    expect(screen.getByText("Did you forget me already?")).toBeInTheDocument();
    fireEvent.click(screen.getByTestId("forget-no"));
    await tick(LEAVE_MS + 50);

    // So you love me? → I love you 3000/365/24/7 → pigeon brings the gift
    expect(screen.getByText("So you love me?")).toBeInTheDocument();
    fireEvent.click(screen.getByTestId("love-yes"));
    expect(screen.getByText("3000/365/24/7")).toBeInTheDocument();
    await tick(2300);
    expect(screen.getByLabelText("Open the gift")).toBeInTheDocument(); // hidden until the pigeon drops it
  });
});

describe("runaway button", () => {
  it("jumps away and never presses", () => {
    render(<RunawayButton label="Yes" testId="r" />);
    fireEvent.pointerEnter(screen.getByTestId("r"), { clientX: 10, clientY: 10 });
    const moved = screen.getByTestId("r");
    expect(moved).toHaveClass("runaway");
    expect(moved.parentElement).toBe(document.body);
  });
});

describe("letter", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks(); });

  it("counts down one minute", async () => {
    const done = vi.fn();
    render(<Countdown seconds={60} onDone={done} />);
    expect(screen.getByRole("timer")).toHaveTextContent("1:00");
    await tick(30_000);
    expect(screen.getByRole("timer")).toHaveTextContent("0:30");
    await tick(30_000);
    expect(done).toHaveBeenCalledTimes(1);
  });

  it("limits the reply to 1,246 characters", () => {
    render(<LetterPage onDone={() => {}} />);
    const box = screen.getByLabelText("Write back to me");
    fireEvent.change(box, { target: { value: "a".repeat(1300) } });
    expect(box.value).toHaveLength(1246);
    expect(screen.getByText("1,246 / 1,246")).toBeInTheDocument();
  });

  it("sends a reply with the Send button", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("{}", { status: 201 }));
    render(<LetterPage onDone={() => {}} />);
    fireEvent.change(screen.getByLabelText("Write back to me"), { target: { value: "  I love you too  " } });
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Send" })); });
    expect(fetchMock).toHaveBeenCalledWith("/api/replies", expect.objectContaining({
      method: "POST", body: JSON.stringify({ message: "I love you too" }),
    }));
    expect(screen.getByText("Your message was delivered 💌")).toBeInTheDocument();
  });

  it("shows the server error", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(JSON.stringify({ error: "Message cannot be empty" }), { status: 400 }));
    render(<LetterPage onDone={() => {}} />);
    fireEvent.change(screen.getByLabelText("Write back to me"), { target: { value: "x" } });
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Send" })); });
    expect(screen.getByText(/Couldn't send it: Message cannot be empty/)).toBeInTheDocument();
  });

  it("sends an unsent draft when the minute is up, then says goodbye", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("{}", { status: 201 }));
    const done = vi.fn();
    render(<LetterPage onDone={done} />);
    fireEvent.change(screen.getByLabelText("Write back to me"), { target: { value: "see you soon" } });
    await tick(60_000);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(done).toHaveBeenCalledTimes(1);
  });

  it("closes without sending anything when the box is empty", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch");
    const done = vi.fn();
    render(<LetterPage onDone={done} />);
    await tick(60_000);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(done).toHaveBeenCalledTimes(1);
  });
});

describe("goodbye", () => {
  it("shows the goodbye message", async () => {
    const { default: Goodbye } = await import("../components/Goodbye.jsx");
    render(<Goodbye />);
    expect(screen.getByText(/Let's do/)).toHaveTextContent("Let's do porda and get married soon");
  });
});
