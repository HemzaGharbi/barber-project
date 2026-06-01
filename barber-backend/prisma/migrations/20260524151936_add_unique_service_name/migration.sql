/*
  Warnings:

  - A unique constraint covering the columns `[name]` on the table `BarberService` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "BarberService_name_key" ON "BarberService"("name");
