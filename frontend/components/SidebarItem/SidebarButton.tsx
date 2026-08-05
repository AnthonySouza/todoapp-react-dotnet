
import { SvgIconComponent } from '@mui/icons-material';
import { SidebarButtonIcon } from './SidebarButtonIcon';
import { ListItemButton, ListItemText } from "@mui/material";

type Props = {
    icon: SvgIconComponent;
    text: string;
}

export function SidebarButton({ icon, text }: Props) {
    return (
        
        <ListItemButton>
            <SidebarButtonIcon Icon={icon} />
            <ListItemText primary={text} />
        </ListItemButton>

    );
}