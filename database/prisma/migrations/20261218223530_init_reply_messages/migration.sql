-- CreateTable
CREATE TABLE "reply_messages" (
    "id" UUID NOT NULL,
    "message" VARCHAR(1246) NOT NULL,
    "user_agent" VARCHAR(512),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "reply_messages_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "reply_messages_created_at_idx" ON "reply_messages"("created_at");
