-- CreateTable
CREATE TABLE "public"."M_PlantMaster" (
    "Id" SERIAL NOT NULL,
    "CompanyCode" VARCHAR(100) NOT NULL,
    "PlantCode" VARCHAR(50) NOT NULL,
    "PlantName" VARCHAR(200),
    "TypeId" INTEGER NOT NULL,
    "IsActive" INTEGER NOT NULL,
    "CreatedDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "CreatedBy" VARCHAR(50) NOT NULL,
    "ModifiedDate" TIMESTAMP(3),
    "ModifiedBy" VARCHAR(50),

    CONSTRAINT "M_PlantMaster_pkey" PRIMARY KEY ("Id")
);

-- CreateIndex
CREATE UNIQUE INDEX "M_PlantMaster_PlantName_key" ON "public"."M_PlantMaster"("PlantName");
