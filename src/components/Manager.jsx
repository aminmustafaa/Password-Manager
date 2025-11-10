import React, { use } from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { useRef } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {

    const ref = useRef();
    const [form, setForm] = useState({
        site: "",
        username: "",
        password: ""
    })

    // const [passwordArray, setPasswordArray] = useState([])
    const [password, setPassword] = useState("")

    useEffect(() => {
        const password = localStorage.getItem("passwords")
        if (password) {
            setPassword(JSON.parse(password))
        }
    }, [])
    // useEffect(() => {
    //     let password = localStorage.getItem("passwords")
    //     if (password) {
    //         password = JSON.parse(password)
    //         setPasswordArray(password)
    //     }
    // }, [])


    const copytext = (text) => {

        toast('Copied To ClipBoard!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
        navigator.clipboard.writeText(text)
    }

    const Save = () => {

        setPassword([...password, { ...form, id: uuidv4() }])
        localStorage.setItem("passwords", JSON.stringify([...password, { ...form, id: uuidv4() }]))
        // setpasswordArray([...passwordArray, form])
        // localStorage.setItem("passwords", JSON.stringify([...passwordArray, form]))
        console.log([...password, form])
    }

    // const deletePassword = (id) => {
    //     console.log("deletePassword", id)
    // }

    // const d = () => {

    //     setPassword([...password, { ...form, id: uuidv4() }])
    //     localStorage.setItem("passwords", JSON.stringify([...password, { ...form, id: uuidv4() }]))
    //     // setpasswordArray([...passwordArray, form])
    //     // localStorage.setItem("passwords", JSON.stringify([...passwordArray, form]))
    //     console.log([...password, form])
    // }


    const deletePassword = (id) => {
        const newPassword = password.filter((item) => item.id !== id)
        setPassword(newPassword)
        localStorage.setItem("passwords", JSON.stringify(newPassword))
        toast('Password Deleted!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
    }


    const editPassword = (id) => {
        setForm(password.filter((item) => item.id === id)[0])
        const newPassword = password.filter((item) => item.id !== id)
        setPassword(newPassword)


    }


    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    return (
        <>


            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
            />


            <div className="absolute top-0 z-[-2] h-screen w-screen bg-[#000000] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px]"></div>
            <div className="p-3 md:mycontainer min-h-[88.2vh]  text-white">
                <h1 className="text-4xl font-bold text-center text-white">
                    <span className="text-cyan-400">&lt;</span>
                    <span>Pass</span>
                    <span className="text-cyan-400">VAULT/&gt;</span>
                </h1>
                <p className="text-cyan-500 text-lg text-center">Your own Password Manager</p>

                <div className="flex flex-col p-4 gap-10 items-center">
                    <input value={form.site} onChange={handleChange} placeholder="Enter website URL" className="rounded-full bg-slate-800 border border-cyan-500 w-full p-4 py-1 text-white placeholder-cyan-300" type="text" name="site" id="site" />

                    <div className="flex flex-col md:flex-row w-full justify-center gap-8">
                        <input value={form.username} onChange={handleChange} placeholder="Enter Username" className="rounded-full bg-slate-800 border border-cyan-500 w-full p-4 py-1 text-white placeholder-cyan-300" type="text" name="username" id="username" />

                        <div className="relative">
                            <input value={form.password} onChange={handleChange} placeholder="Enter Password" className="rounded-full bg-slate-800 border border-cyan-500 w-full p-4 py-1 text-white placeholder-cyan-300" type="password" name="password" id="password" />
                            <span className="absolute right-[3px] top-[4px] cursor-pointer">
                            </span>
                        </div>
                    </div>

                    <button onClick={Save} className="flex justify-center items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-full px-8 py-2 w-fit border border-cyan-800">
                        <lord-icon src="https://cdn.lordicon.com/jgnvfzqg.json" trigger="hover"></lord-icon>
                        Save
                    </button>
                </div>

                <div className="passwords">
                    <h2 className="font-bold text-2xl py-4 text-cyan-400">Your Passwords</h2>
                    {password.length === 0 && <div className="text-slate-400">No passwords to show</div>}
                    {password.length != 0 && <table className="table-auto w-full rounded-md overflow-hidden mb-10 text-white">
                        <thead className="bg-cyan-800 text-white">
                            <tr>
                                <th className="py-2">Site</th>
                                <th className="py-2">Username</th>
                                <th className="py-2">Password</th>
                                <th className="py-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-slate-800 text-cyan-200">
                            {password && password.map((item, index) => {
                                return <tr key={index}>
                                    <td className="py-2 border border-slate-700 text-center">
                                        <div className="flex items-center justify-center text-cyan-400">
                                            {item.site}
                                            <div className="lordiconcopy size-7 cursor-pointer " onClick={() => { copytext(item.site) }}>
                                                <lord-icon src="https://cdn.lordicon.com/iykgtsbt.json" trigger="hover" style={{ width: "25px", height: "25px", paddingTop: "3px", paddingLeft: "3px" }}></lord-icon>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-2 border border-slate-700 text-center">
                                        <div className="flex items-center justify-center">
                                            {item.username}
                                            <div className="lordiconcopy size-7 cursor-pointer " onClick={() => { copytext(item.username) }}>
                                                <lord-icon src="https://cdn.lordicon.com/iykgtsbt.json" trigger="hover" style={{ width: "25px", height: "25px", paddingTop: "3px", paddingLeft: "3px" }}></lord-icon>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-2 border border-slate-700 text-center">
                                        <div className="flex items-center justify-center">
                                            {item.password}
                                            <div className="lordiconcopy size-7 cursor-pointer " onClick={() => { copytext(item.password) }}>
                                                <lord-icon src="https://cdn.lordicon.com/iykgtsbt.json" trigger="hover" style={{ width: "25px", height: "25px", paddingTop: "3px", paddingLeft: "3px" }}></lord-icon>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="justify-center py-2 border border-slate-700 text-center">
                                        <span className="cursor-pointer mx-1" onClick={() => editPassword(item.id)}>
                                            <lord-icon src="https://cdn.lordicon.com/gwlusjdu.json" trigger="hover" style={{ width: "25px", height: "25px" }}  ></lord-icon>
                                        </span>
                                        <span className="cursor-pointer mx-1" onClick={() => deletePassword(item.id)}>
                                            <lord-icon src="https://cdn.lordicon.com/skkahier.json" trigger="hover" style={{ width: "25px", height: "25px" }}></lord-icon>
                                        </span>
                                    </td>
                                </tr>
                            }
                            )}
                        </tbody>
                    </table>}

                </div>
            </div>


        </>
    )
}

export default Manager
