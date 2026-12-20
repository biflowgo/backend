import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1797742509314 implements MigrationInterface {
    name = 'InitialSchema1797742509314'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."product_status_enum" AS ENUM('ACTIVE', 'INACTIVE', 'DELETED')`);
        await queryRunner.query(`CREATE TABLE "product" ("id" character varying NOT NULL, "businessId" character varying NOT NULL, "categoryId" character varying, "name" character varying NOT NULL, "description" character varying, "price" numeric(12,2) NOT NULL, "stock" integer NOT NULL DEFAULT '0', "image" character varying, "status" "public"."product_status_enum" NOT NULL DEFAULT 'ACTIVE', "deletedAt" TIMESTAMP WITH TIME ZONE, CONSTRAINT "PK_bebc9158e480b949565b4dc7a82" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_8b95800811275dd98a888044d5" ON "product" ("businessId") `);
        await queryRunner.query(`CREATE INDEX "IDX_ff0c0301a95e517153df97f681" ON "product" ("categoryId") `);
        await queryRunner.query(`CREATE TYPE "public"."category_status_enum" AS ENUM('ACTIVE', 'INACTIVE', 'DELETED')`);
        await queryRunner.query(`CREATE TABLE "category" ("id" character varying NOT NULL, "businessId" character varying NOT NULL, "name" character varying NOT NULL, "description" character varying, "status" "public"."category_status_enum" NOT NULL DEFAULT 'ACTIVE', "deletedAt" TIMESTAMP WITH TIME ZONE, CONSTRAINT "PK_9c4e4a89e3674fc9f382d733f03" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_38a5797d0473710fb41af5a97f" ON "category" ("businessId") `);
        await queryRunner.query(`CREATE TYPE "public"."business_status_enum" AS ENUM('ACTIVE', 'INACTIVE', 'DELETED')`);
        await queryRunner.query(`CREATE TABLE "business" ("id" character varying NOT NULL, "name" character varying NOT NULL, "description" character varying, "address" character varying, "phone" character varying, "email" character varying NOT NULL, "logo" character varying, "status" "public"."business_status_enum" NOT NULL DEFAULT 'ACTIVE', "deletedAt" TIMESTAMP WITH TIME ZONE, CONSTRAINT "PK_0bd850da8dafab992e2e9b058e5" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "business"`);
        await queryRunner.query(`DROP TYPE "public"."business_status_enum"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_38a5797d0473710fb41af5a97f"`);
        await queryRunner.query(`DROP TABLE "category"`);
        await queryRunner.query(`DROP TYPE "public"."category_status_enum"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_ff0c0301a95e517153df97f681"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_8b95800811275dd98a888044d5"`);
        await queryRunner.query(`DROP TABLE "product"`);
        await queryRunner.query(`DROP TYPE "public"."product_status_enum"`);
    }

}
