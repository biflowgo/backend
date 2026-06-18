import { BusinessRepository } from "src/business/domain/business.repository";
import { BusinessNotFoundException } from "../exceptions/business-not-found.exception";

export class BusinessFinder {

    constructor(
        private readonly businessRepository: BusinessRepository,
    ){}
    
    async findOneById(id: string){
        const business = await this.businessRepository.findById(id);

        if(!business){
            throw new BusinessNotFoundException('Business not found');
        }

        return business;
    }
}