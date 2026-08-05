import {
  Box,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";

import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import SearchIcon from "@mui/icons-material/Search";
import ControlPointIcon from "@mui/icons-material/ControlPoint";
import InboxIcon from "@mui/icons-material/Inbox";
import TodayIcon from "@mui/icons-material/Today";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import FilterListAltIcon from "@mui/icons-material/FilterListAlt";
import BarChartIcon from "@mui/icons-material/BarChart";
import AddIcon from "@mui/icons-material/Add";
import QuestionMarkIcon from "@mui/icons-material/QuestionMark";

import { SidebarItem } from "./SidebarItem";

const DRAWER_WIDTH = 260;

export function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      anchor="left"
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: DRAWER_WIDTH,
          boxSizing: "border-box",
          backgroundColor: "#fcfaf8",
          color: "#222",
        },
      }}
    >
      <List>

        <SidebarItem icon={AccountCircleIcon} text="Usuário" />

      </List>

      <Divider sx={{ borderColor: "transparent" }} />

      <List>

        <SidebarItem icon={ControlPointIcon} text="Adicionar tarefa" />

      </List>

      <List sx={{ flexGrow: 1, overflowY: "auto" }}>

        <SidebarItem icon={SearchIcon} text="Buscar" />
        <SidebarItem icon={InboxIcon} text="Entrada" />
        <SidebarItem icon={TodayIcon} text="Hoje" />
        <SidebarItem icon={EventAvailableIcon} text="Em breve" />
        <SidebarItem icon={FilterListAltIcon} text="Filtros e Etiquetas" />
        <SidebarItem icon={BarChartIcon} text="Relatórios" />

        <Divider sx={{ borderColor: "#334155", my: 1 }} />

        <ListItem disablePadding>
          <ListItemButton>
            <ListItemText primary="Meus Projetos" />
          </ListItemButton>
        </ListItem>
      </List>

      <List sx={{ position: "absolute", bottom: 0, width: "100%" }}>

        <SidebarItem icon={AddIcon} text="Adicionar uma equipe" />

        <Divider sx={{ borderColor: "#334155", my: 1 }} />

        <SidebarItem icon={QuestionMarkIcon} text="Ajuda e recursos" />

      </List>
    </Drawer>
  );
}
