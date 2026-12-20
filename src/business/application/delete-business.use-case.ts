import { BusinessRepository } from "../domain/business.repository";
import { BusinessFinder } from './finder/business.finder';

export class DeleteBusinessUseCase {

    constructor(
        private readonly businessFinder: BusinessFinder,
        private readonly businessRepository: BusinessRepository
    ){}

    async execute(id: string): Promise<void> {
        const business = await this.businessFinder.findOneById(id);
        return this.businessRepository.update(business.delete());
    }
}
