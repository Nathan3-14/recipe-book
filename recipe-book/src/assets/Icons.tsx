const small = "18px";
const medium = "18px";
const large = "24px";

export function BinIcon({colour: colour}: {colour?: string}) {
    return <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        height={medium}
        width={small}
        fill={colour ? colour : "#E3E3E3"}
    >
        <path d="M7,21q-0.82,0-1.41-0.59T5,19V6H4V4H9V3h6V4h5V6H19V19q0,0.82-0.59,1.41T17,21H7ZM17,6H7V19H17V6ZM9,17h2V8H9v9Zm4,0h2V8H13v9ZM7,6V19V6Z"/>
    </svg>
}

export function AddIcon({colour}: {colour?: string}) {
    return <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        height={large}
        width={large}
        fill={colour ? colour : "#E3E3E3"}
    >
        <path d="M11,13H5V11h6V5h2v6h6v2H13v6H11V13Z"/>
    </svg>
}

export function ArrowUpIcon({colour}: {colour?: string}) {
    return <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        height={small}
        width={small}
        fill={colour ? colour : "#E3E3E3"}
    >
        <path d="M11,20V7.82l-5.6,5.6L4,12l8-8l8,8l-1.4,1.42L13,7.82V20H11Z"/>
    </svg>
}

export function ArrowDownIcon({colour}: {colour?: string}) {
    return <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        height={small}
        width={small}
        fill={colour ? colour : "#E3E3E3"}
    >
        <path d="M11,4V16.18l-5.6-5.6L4,12l8,8l8-8l-1.4-1.43L13,16.18V4H11Z"/>
    </svg>
}

export function CloseIcon({colour}: {colour?: string}) {
    return <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        height={medium}
        width={medium}
        fill={colour ? colour : "#E3E3E3"}
    >
        <path d="M6.4,19L5,17.6L10.6,12L5,6.4L6.4,5L12,10.6L17.6,5L19,6.4L13.4,12L19,17.6L17.6,19L12,13.4L6.4,19Z"/>
    </svg>
}

