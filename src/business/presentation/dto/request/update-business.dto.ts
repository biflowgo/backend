import { IsIn, ValidateIf } from "class-validator";
import { EDITABLE_STATUSES, type EditableStatus } from "src/shared/domain/record-status.enum";
import { CreateBusinessDto } from "./create-business.dto";


export class UpdateBusinessDto extends CreateBusinessDto {

    @ValidateIf((_, value) => value !== undefined)
    @IsIn(EDITABLE_STATUSES)
    status?: EditableStatus;
}
