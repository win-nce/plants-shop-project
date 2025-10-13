interface Menu{
    id: number;
    name:string;
    to: string
}

export const nav: Menu[] = [
    {
        id: 1,
        name: "Home",
        to: "/"
    },
    {
        id: 2,
        name: "Plants type▾",
        to: "#type"
    },
    {
        id: 3,
        name: "More",
        to: "#more"
    },
    {
        id: 4,
        name: "Contact",
        to: "#"
    }
]

