/*
  Warnings:

  - You are about to drop the `Category` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Project` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `VolunteerOffer` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_CategoryToVolunteerOffer` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_TagToVolunteerOffer` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `categories` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `tags` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `users` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `volunteer_offers` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Project" DROP CONSTRAINT "Project_categoryId_fkey";

-- DropForeignKey
ALTER TABLE "VolunteerOffer" DROP CONSTRAINT "VolunteerOffer_categoryId_fkey";

-- DropForeignKey
ALTER TABLE "_CategoryToVolunteerOffer" DROP CONSTRAINT "_CategoryToVolunteerOffer_A_fkey";

-- DropForeignKey
ALTER TABLE "_CategoryToVolunteerOffer" DROP CONSTRAINT "_CategoryToVolunteerOffer_B_fkey";

-- DropForeignKey
ALTER TABLE "_TagToVolunteerOffer" DROP CONSTRAINT "_TagToVolunteerOffer_A_fkey";

-- DropForeignKey
ALTER TABLE "_TagToVolunteerOffer" DROP CONSTRAINT "_TagToVolunteerOffer_B_fkey";

-- DropForeignKey
ALTER TABLE "volunteer_offers" DROP CONSTRAINT "volunteer_offers_userId_fkey";

-- DropTable
DROP TABLE "Category";

-- DropTable
DROP TABLE "Project";

-- DropTable
DROP TABLE "VolunteerOffer";

-- DropTable
DROP TABLE "_CategoryToVolunteerOffer";

-- DropTable
DROP TABLE "_TagToVolunteerOffer";

-- DropTable
DROP TABLE "categories";

-- DropTable
DROP TABLE "tags";

-- DropTable
DROP TABLE "users";

-- DropTable
DROP TABLE "volunteer_offers";

-- DropEnum
DROP TYPE "Role";

-- CreateTable
CREATE TABLE "Client" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "phone" TEXT,
    "qrCode" TEXT NOT NULL,
    "points" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Client_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BarberService" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "points" INTEGER NOT NULL,

    CONSTRAINT "BarberService_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Visit" (
    "id" TEXT NOT NULL,
    "clientId" TEXT NOT NULL,
    "serviceId" TEXT NOT NULL,
    "earnedPoint" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Visit_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Client_qrCode_key" ON "Client"("qrCode");

-- AddForeignKey
ALTER TABLE "Visit" ADD CONSTRAINT "Visit_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "Client"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Visit" ADD CONSTRAINT "Visit_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES "BarberService"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
