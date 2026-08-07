import { Button, Icon, ListItem, ListItemButton } from '@mui/material';
import { SvgIconComponent } from '@mui/icons-material';

import { UserSideBarItemAvatar } from './UserSideBarItemAvatar';
import { UserSideBarButtonIcon } from './UserSideBarButtonIcon';

import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import ViewSidebarOutlinedIcon from '@mui/icons-material/ViewSidebarOutlined';

type Props = {
    userName: string;
    userPicture?: string;
}


export function UserSideBarItem({ userName, userPicture }: Props) {
    return (

        <div>


            <UserSideBarButtonIcon userName={userName} />

            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "5px", padding: "0px 10px" }}>
                
                <Button sx={{ paddingTop: "8px", paddingBottom: "4px", paddingLeft: "8px", paddingRight: "8px", borderRadius: "4px", backgroundColor: "transparent", color: "#222",}}>
                    <Icon sx={{fontSize: "18px;", color: "#222"}} component={NotificationsNoneIcon} />
                </Button>

                <Button sx={{ paddingTop: "8px", paddingBottom: "8px", paddingLeft: "8px", paddingRight: "8px", borderRadius: "4px", width: "32px", height: "32px", backgroundColor: "transparent", color: "#222", "&:hover": {
                    backgroundColor: "#a8a8a8",
                }}}>
                    <Icon sx={{fontSize: "18px;", color: "#222"}} component={ViewSidebarOutlinedIcon} />
                </Button>
            </div>

        </div>



    );
}