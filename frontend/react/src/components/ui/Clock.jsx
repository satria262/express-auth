import { useEffect, useState } from "react";

export default function Clock () {
    const [time, setTime] = useState(new Date())

    useEffect(() =>{
        const now = new Date();

        const msUntilTomorrow =
        new Date(
            now.getFullYear(),
            now.getMonth(),
            now.getDate() + 1
        ) - now;

        const timeout = setTimeout(() => {
        setDate(new Date());

        const interval = setInterval(() => {
            setDate(new Date());
        }, 86400000); // 24 jam
        }, msUntilTomorrow);
        return () => clearTimeout(time)
    }, [])

    return (
        <div>{time.toLocaleDateString([], { month: "short", day: "2-digit", year: "numeric" })}</div>
    )
}