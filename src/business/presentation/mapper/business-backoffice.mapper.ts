import { BusinessResponseDto } from "../dto/response/business-webapp.resource";
export class BusinessBackofficeMapper {
  
    static toDto(business: any): BusinessResponseDto {
        const dto = new BusinessResponseDto();
        dto.name = business.name;
        dto.description = business.description;
        dto.address = business.address;
        dto.phone = business.phone;
        dto.email = business.email;
        dto.logo = business.logo;
        return dto;
    }

    static toListDto(businesses: any[]): BusinessResponseDto[] {
        return businesses.map(business => this.toDto(business));
    }
}