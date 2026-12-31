import { BusinessRepository } from "src/business/domain/business.repository";
import { CreateBusinessProps, BusinessEntity } from "../domain/business.entity";
import { IdGenerator } from "src/core/id/id.generator";

export class CreateBusinessUseCase {

    constructor(
        private readonly businessRepository: BusinessRepository,
        private readonly idGenerator: IdGenerator
    ){}

    async execute(data: Omit<CreateBusinessProps, 'id'>): Promise<void> {
        const business: BusinessEntity = BusinessEntity.create({
            ...data,
            id: this.idGenerator.generate(),
        });

        return this.businessRepository.save(business);
    }
}
