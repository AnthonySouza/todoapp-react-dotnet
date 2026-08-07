import { Button, Icon } from '@mui/material';

import { UserSideBarItemAvatar } from './UserSideBarItemAvatar';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

type Props = {
    userName: string;
}

export function UserSideBarButtonIcon({ userName }: Props) {
    return (
        <Button sx={{
            display: "flex", alignItems: "center", justifyContent: "center", width: "100%", gap: "10px", flexDirection: "row", backgroundColor: "transparent", color: "#222",
            "&:hover": {
                backgroundColor: "#d7d7d7",
            },
        }}>

            <UserSideBarItemAvatar userName={userName} />

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
                <p>{userName}</p>
                <Icon component={KeyboardArrowDownIcon} />
            </div>

        </Button>
    );

}