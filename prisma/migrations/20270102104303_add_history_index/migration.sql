-- CreateIndex
CREATE INDEX "submissions_visitor_id_created_at_id_idx" ON "submissions"("visitor_id", "created_at" DESC, "id" DESC);
