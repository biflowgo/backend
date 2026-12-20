import { BusinessEntity } from "../../domain/business.entity";
import { BusinessBackofficeResource } from "../dto/response/business-backoffice.resource";

export class BusinessBackofficeMapper {

    static toDto(business: BusinessEntity): BusinessBackofficeResource {
        const props = business.businessEntityProps;

        return {
            id: props.id,
            name: props.name,
            description: props.description ?? null,
            address: props.address ?? null,
            phone: props.phone ?? null,
            email: props.email,
            logo: props.logo ?? null,
            status: props.status,
            deletedAt: props.deletedAt
        };
    }

    static toListDto(businesses: BusinessEntity[]): BusinessBackofficeResource[] {
        return businesses.map(business => this.toDto(business));
    }
}
