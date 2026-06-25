-- CreateTable
CREATE TABLE "public"."M_CompanyMaster" (
    "Id" SERIAL NOT NULL,
    "CompanyCode" VARCHAR(50) NOT NULL,
    "CompanyName" VARCHAR(200) NOT NULL,
    "IsActive" INTEGER NOT NULL,
    "CreatedDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "CreatedBy" VARCHAR(10) NOT NULL,
    "ModifiedDate" TIMESTAMP(3),
    "ModifiedBy" VARCHAR(10),

    CONSTRAINT "M_CompanyMaster_pkey" PRIMARY KEY ("Id")
);

-- CreateIndex
CREATE UNIQUE INDEX "M_CompanyMaster_CompanyName_key" ON "public"."M_CompanyMaster"("CompanyName");
