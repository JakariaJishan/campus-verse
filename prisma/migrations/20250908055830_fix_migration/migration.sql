/*
  Warnings:

  - Added the required column `category` to the `achievements` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "public"."AchievementCategory" AS ENUM ('WELCOME', 'PARTICIPATION');

-- AlterTable
ALTER TABLE "public"."achievements" ADD COLUMN     "category" "public"."AchievementCategory" NOT NULL;
