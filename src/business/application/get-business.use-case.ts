import { BusinessEntity } from "../domain/business.entity";
import { BusinessFinder } from "./finder/business.finder";

export class GetBusinessUseCase {
    constructor(
        private readonly businessFinder: BusinessFinder,
    ){}

    async execute(id: string): Promise<BusinessEntity> {
        return await this.businessFinder.findOneById(id);
    }
}