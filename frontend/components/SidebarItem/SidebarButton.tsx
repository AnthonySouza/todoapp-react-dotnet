import { SvgIconComponent } from "@mui/icons-material";
import { SidebarButtonIcon } from "./SidebarButtonIcon";
import { ListItemButton, ListItemText } from "@mui/material";

type Props = {
  icon?: SvgIconComponent;
  text: string;
  hasIcon?: boolean;
};

export function SidebarButton({ icon, text, hasIcon = false }: Props) {
  return (
    <ListItemButton>
      {hasIcon && <SidebarButtonIcon Icon={icon} />}
      <ListItemText primary={text} />
    </ListItemButton>
  );
}
