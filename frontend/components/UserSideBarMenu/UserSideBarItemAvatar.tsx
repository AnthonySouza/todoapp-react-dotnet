import { ListItemText } from "@mui/material";

type Props = {
    userName?: string;
    userPicture?: string;
}

export function UserSideBarItemAvatar({ userName, userPicture }: Props) {
    return (
         <div style={{ display: "flex", alignItems: "center", padding: "4px", width: "24px", height: "24px", borderRadius: "100%", backgroundColor: "#0193e8", justifyContent: "center" }}>

            {userPicture ? (<img src={userPicture} alt="Logo Usuário" style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} />) :
                (userName && <a style={{ color: "white", textDecoration: "none", fontVariant: "uppercase", fontWeight: "bold", fontSize: "16px" }}> {userName.charAt(0)} </a>)}

        </div>

    );
}