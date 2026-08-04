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
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <AccountCircleIcon />
            </ListItemIcon>
            <ListItemText primary="Usuário" />
          </ListItemButton>
        </ListItem>
      </List>

      <Divider sx={{ borderColor: "transparent" }} />

      <List>
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <ControlPointIcon />
            </ListItemIcon>
            <ListItemText primary="Adicionar tarefa" />
          </ListItemButton>
        </ListItem>
      </List>

      <List sx={{ flexGrow: 1, overflowY: "auto" }}>
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <SearchIcon />
            </ListItemIcon>
            <ListItemText primary="Buscar" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <InboxIcon />
            </ListItemIcon>
            <ListItemText primary="Entrada" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <TodayIcon />
            </ListItemIcon>
            <ListItemText primary="Hoje" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <EventAvailableIcon />
            </ListItemIcon>
            <ListItemText primary="Em breve" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <FilterListAltIcon />
            </ListItemIcon>
            <ListItemText primary="Filtros e Etiquetas" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <BarChartIcon />
            </ListItemIcon>
            <ListItemText primary="Relatórios" />
          </ListItemButton>
        </ListItem>

        <Divider sx={{ borderColor: "#334155", my: 1 }} />

        <ListItem disablePadding>
          <ListItemButton>
            <ListItemText primary="Meus Projetos" />
          </ListItemButton>
        </ListItem>
      </List>

      <List sx={{ position: "absolute", bottom: 0, width: "100%" }}>
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <AddIcon />
            </ListItemIcon>
            <ListItemText primary="Adicionar uma equipe" />
          </ListItemButton>
        </ListItem>

        <Divider sx={{ borderColor: "#334155", my: 1 }} />

        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <QuestionMarkIcon />
            </ListItemIcon>
            <ListItemText primary="Ajuda e recursos" />
          </ListItemButton>
        </ListItem>
      </List>
    </Drawer>
  );
}
