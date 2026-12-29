/*
  Warnings:

  - You are about to drop the column `lang` on the `submissions` table. All the data in the column will be lost.
  - Added the required column `language` to the `submissions` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "submissions" DROP COLUMN "lang",
ADD COLUMN     "language" TEXT NOT NULL;
