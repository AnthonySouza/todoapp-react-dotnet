import { ListItem, ListItemButton } from "@mui/material";
import { SvgIconComponent } from "@mui/icons-material";
import { SidebarButton } from "./SidebarButton";

type Props = {
  icon?: SvgIconComponent;
  text: string;
  hasIcon?: boolean;
};

export function SidebarItem({ icon, text, hasIcon }: Props) {
  return (
    <ListItem disablePadding>
      <SidebarButton icon={icon} text={text} hasIcon={hasIcon} />
    </ListItem>
  );
}
