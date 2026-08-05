import {
    ListItemIcon
} from "@mui/material";

import { SvgIconComponent } from "@mui/icons-material"

type Props = {
    Icon: SvgIconComponent;
}

export function SidebarButtonIcon({ Icon }: Props) {
    return (
        <ListItemIcon>
            <Icon />
        </ListItemIcon>
    );
}