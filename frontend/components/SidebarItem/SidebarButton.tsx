import { SvgIconComponent } from "@mui/icons-material";
import { SidebarButtonIcon } from "./SidebarButtonIcon";
import { ListItemButton, ListItemText } from "@mui/material";

type Props = {
    icon?: SvgIconComponent;
    text: string;
    showNumber?: number;
}

export function SidebarButton({ icon, text, showNumber }: Props) {
    return (

        <ListItemButton>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", flexDirection: "row", justifyContent: "space-between", width: "100%" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>

                    {icon && <SidebarButtonIcon Icon={icon} />}

                    <ListItemText primary={text} />
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    
                    {showNumber !== undefined && showNumber > 0 && (
                        <ListItemText primary={showNumber.toString()} />
                    )}
                    
                </div>
            </div>
        </ListItemButton>

    );
}
