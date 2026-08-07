import { ListItem, ListItemButton } from "@mui/material";
import { SvgIconComponent } from "@mui/icons-material";
import { SidebarButton } from "./SidebarButton";

type Props = {
    icon?: SvgIconComponent;
    text: string;
    showNumber?: number;
}

export function SidebarItem({ icon, text, showNumber }: Props) {
    return (

        <ListItem disablePadding>
            <SidebarButton icon={icon} text={text} showNumber={showNumber} />
        </ListItem>

    );
}
