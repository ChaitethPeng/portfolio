/*
  Warnings:

  - You are about to drop the column `updatedAt` on the `Activity` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Activity" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "eventType" TEXT NOT NULL DEFAULT 'Others',
    "description" TEXT NOT NULL,
    "eventDate" DATETIME NOT NULL,
    "address" TEXT NOT NULL,
    "coverImage" TEXT,
    "albumImages" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_Activity" ("address", "albumImages", "coverImage", "createdAt", "description", "eventDate", "id", "name") SELECT "address", "albumImages", "coverImage", "createdAt", "description", "eventDate", "id", "name" FROM "Activity";
DROP TABLE "Activity";
ALTER TABLE "new_Activity" RENAME TO "Activity";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
