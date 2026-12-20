import { UpdateBusinessProps } from '../domain/business.entity';
import { BusinessRepository } from "../domain/business.repository";
import { BusinessFinder } from './finder/business.finder';

export class UpdateBusinessUseCase {

    constructor(
        private readonly businessFinder: BusinessFinder,
        private readonly businessRepository: BusinessRepository
    ){}

    async execute(id: string, changes: UpdateBusinessProps): Promise<void> {
        const business = await this.businessFinder.findOneById(id);
        return this.businessRepository.update(business.update(changes));
    }
}
