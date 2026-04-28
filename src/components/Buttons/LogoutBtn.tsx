"use client"
import { useRouter } from "next/navigation";
import { IoLogOutOutline } from "react-icons/io5";

function LogoutBtn({ className }: { className: string }) {

    const logoutHandler = async () => {
        try {
            const response = await fetch(`http://localhost:3000/api/logout`);
            const data = await response.json();

            if (response.status == 200) {
                console.log(data.message)
                window.location.href = "/"
            } else {
                console.log(data.message)

            }

        }
        catch (err) {
            new Error("Failed, Cant loged out!")
        }
    }

    return (
        <button
            className={`${className} 
                text-red-500 
                cursor-pointer 
                hover:text-red-400 t
                ransition-all 
                flex 
                items-center 
                gap-1`}
            onClick={logoutHandler}
        >
            <IoLogOutOutline className='text-2xl' />
            Log Out
        </button>
    )
}

export default LogoutBtn