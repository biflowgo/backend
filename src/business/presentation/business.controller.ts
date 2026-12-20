import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post } from "@nestjs/common";

import { GetBusinessesUseCase } from '../application/get-businesses.use-case';
import { CreateBusinessUseCase } from '../application/create-business.use-case';
import { UpdateBusinessUseCase } from "../application/update-business.use-case";
import { DeleteBusinessUseCase } from "../application/delete-business.use-case";

import { CreateBusinessDto, UpdateBusinessDto } from "./dto/request";
import { BusinessBackofficeResource } from "./dto/response/business-backoffice.resource";
import { BusinessBackofficeMapper } from "./mapper/business-backoffice.mapper";
import { GetBusinessUseCase } from "../application/get-business.use-case";


@Controller("business")
export class BusinessController {

    constructor(
        private readonly createBusinessUseCase: CreateBusinessUseCase,
        private readonly updateBusinessUseCase: UpdateBusinessUseCase,
        private readonly deleteBusinessUseCase: DeleteBusinessUseCase,
        private readonly getBusinessUseCase: GetBusinessUseCase,
        private readonly getBusinessesUseCase: GetBusinessesUseCase
    ){ }

    @Get("/:id")
    async findOne(@Param("id") id: string): Promise<BusinessBackofficeResource> {
        return BusinessBackofficeMapper.toDto(await this.getBusinessUseCase.execute(id));
    }

    @Get()
    async findAll(): Promise<BusinessBackofficeResource[]> {
        return BusinessBackofficeMapper.toListDto(await this.getBusinessesUseCase.execute());
    }

    @Post()
    async create(@Body() createBusinessDto: CreateBusinessDto){
        return await this.createBusinessUseCase.execute(createBusinessDto);
    }

    @Patch("/:id")
    async update(@Param("id") id: string, @Body() updateBusinessDto: UpdateBusinessDto){
        return await this.updateBusinessUseCase.execute(id, updateBusinessDto);
    }

    @Delete("/:id")
    @HttpCode(204)
    async delete(@Param("id") id: string){
        return await this.deleteBusinessUseCase.execute(id);
    }
}