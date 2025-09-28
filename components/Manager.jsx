import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useNavigate } from 'react-router-dom';


const Manager = () => {
    const [form, setForm] = useState({ name: "", description: "", picture: "", createdAt: new Date().toISOString() });
    const [dataArray, setDataArray] = useState([]);
    const [showPopup, setShowPopup] = useState(false); // NEW: State to control pop-up visibility

    const navigate = useNavigate(); // Initialize navigation hook


    useEffect(() => {
        let dataList = localStorage.getItem("dataList");
        if (dataList) {
            setDataArray(JSON.parse(dataList)); // Populate the dataArray state
        }
    }, []);

    const saveData = () => {
        if (!form.name || !form.description || !form.picture) {
            alert("Please fill out all fields!");
            return;
        }
        const updatedArray = [{ ...form, id: uuidv4(), createdAt: new Date().toISOString() }, ...dataArray]; //it will get the data from the form and an id from uuid
        setDataArray(updatedArray);
        localStorage.setItem("dataList", JSON.stringify(updatedArray));
        setShowPopup(false); // NEW: Close the pop-up after saving
        setForm({ name: "", description: "", picture: "" }); // NEW: Reset the form
    };

    const deleteData = (id) => {
        let c = confirm("Do you really want to delete this data?")
        if (c) {
            setDataArray(dataArray.filter(item => item.id !== id)); //jo id pass hoge usko filter kr k baki display krdy ga
            localStorage.setItem("dataList", JSON.stringify(dataArray.filter(item => item.id !== id)));
        }
    };

    const editData = (id) => {
        setForm(dataArray.filter(i => i.id === id)[0])
        setDataArray(dataArray.filter(item => item.id !== id)); //jo id pass hoge usko filter kr k baki display krdy ga
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => {
                setForm({ ...form, picture: reader.result });
            };
        }
    };


    //................................................................................................................................//


    return (
        <>

            <div className="h-70 w-full bg-center bg-cover" style={{ backgroundImage: "url('/frontPagePicture2.jpeg')" }}>
                <p className="text-center text-white pt-53">Welcome to UniStay, your one-stop platform for finding comfortable, affordable, and convenient student accommodations.</p>
                <p className="text-center text-white">Whether you're looking for on-campus dorms, private rentals, or shared apartments, we make your search hassle-free.</p>
            </div>
            <button onClick={() => setShowPopup(true)}>
                <img className="w-10 rounded-full cursor-pointer fixed top-[90%] left-[95%]" src="/plusSign.jpg" alt="Profile Picture logo" />
            </button>

            {showPopup && (
                <>
                    {/* Overlay Background to give a dim effect */}
                    <div
                        className="fixed inset-0 bg-opacity-50 z-40"
                        onClick={() => setShowPopup(false)}
                    ></div>

                    {/* Pop-up Card */}
                    <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-slate-200 p-6 rounded-lg shadow-lg z-50 w-[90%] max-w-md">
                        <button
                            className="absolute top-3 right-4 text-gray-500 hover:text-gray-700 text-lg"
                            onClick={() => setShowPopup(false)}
                        >
                            ✖ {/* Close Button */}
                        </button>
                        <h2 className="text-xl font-bold text-center mb-4">Enter University Information</h2>

                        <div className="flex flex-col text-black gap-4">
                            <input
                                value={form.name}
                                onChange={handleChange}
                                placeholder="Enter University Name"
                                className="border border-gray-400 rounded-lg w-full p-2"
                                type="text" name="name"
                            />

                            <input
                                value={form.description}
                                onChange={handleChange}
                                placeholder="Enter University Description"
                                className="border border-gray-400 rounded-lg w-full p-2"
                                type="text"
                                name="description"
                            />

                            {/* Custom File Upload Button */}
                            <label className="border border-gray-400 rounded-lg w-full p-2 cursor-pointer bg-white text-gray-600 text-center">
                                {form.picture ? "Image Selected" : "Choose a Picture"}
                                <input
                                    onChange={handleFileChange}
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    name="picture"
                                />
                            </label>

                            <button
                                onClick={saveData}
                                className="bg-stone-500 hover:bg-green-400 text-white rounded-lg px-4 py-2 mt-2"
                            >
                                Save
                            </button>
                        </div>
                    </div>
                </>
            )}

            <div>
                <div className="dataList">
                    <h2 className='font-bold text-2xl py-2'>Universities</h2>
                    {dataArray.length === 0 && <div>No universities to show</div>}
                    {dataArray.length !== 0 &&
                        <div className="bg-gray-100 flex items-center flex-wrap gap-10 px-5 py-10">
                            {dataArray.map((item, index) => (
                                <div key={index} className='universityCard flex justify-between gap-2 border-2 border-solid rounded-md border-slate-300 w-full'>
                                    <div className="flex gap-4 cursor-pointer w-full" onClick={() => navigate(`/university/${item.name}/${item.description}`, { state: item })}>
                                        <div>{item.picture && (
                                            <div className=" w-30 h-30 overflow-hidden">
                                                <img src={item.picture} alt="University Image" className="w-full h-full object-fill rounded" />
                                            </div>
                                        )}</div>
                                        <div className='mt-1 flex-col gap-4 cursor-pointer w-full'>
                                            <div className='w-full items-center flex justify-between'>
                                                <div>
                                                    <strong>Title:</strong> {item.name}
                                                </div>
                                                <div className="text-sm text-gray-500 mr-2">Date: {new Date(item.createdAt).toLocaleDateString()}
                                                </div>
                                            </div>
                                            <div><strong>Description:</strong>{item.description}</div>
                                        </div>
                                    </div>
                                    <div className="lordIcons flex py-2 ">
                                        <span className="editIcon" onClick={() => { editData(item.id), setShowPopup(true) }}>
                                            <lord-icon
                                                src="https://cdn.lordicon.com/gwlusjdu.json"
                                                trigger="hover"
                                                style={{ "width": "20px", "height": "20px" }}>
                                            </lord-icon>
                                        </span>
                                        <span className="deleteIcon cursor-pointer px-2" onClick={() => { deleteData(item.id) }}>
                                            <lord-icon
                                                src="https://cdn.lordicon.com/skkahier.json"
                                                trigger="hover"
                                                style={{ "width": "20px", "height": "20px" }}>
                                            </lord-icon>
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    }
                </div>


            </div>
        </>
    );
};

export default Manager;
