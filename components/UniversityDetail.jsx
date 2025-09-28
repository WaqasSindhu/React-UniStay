import React, { useEffect, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import { FaCamera, FaPaperclip, FaThumbsUp, FaComment } from 'react-icons/fa';


const UniversityDetail = () => {
    const { universityName, universityDescription } = useParams();
    // const { state: university } = useLocation();
    const [image, setImage] = useState("");
    const [form, setform] = useState({ postDetail: "" });
    const [postArray, setpostArray] = useState([])
    const [count, setCount] = useState(0)

    useEffect(() => {
        let posts = localStorage.getItem("posts");
        // let postArray;
        if (posts) {
            setpostArray(JSON.parse(posts))
        }
    }, [])

    const handleImageChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setImage(imageUrl);
        }
    };

    const savePost = () => {
        const newPost = { ...form, id: uuidv4() };
        const updatedPosts = [newPost, ...postArray];
        setpostArray(updatedPosts);
        localStorage.setItem("posts", JSON.stringify(updatedPosts));
        setform({ postDetail: "", id: "" });
    }

    const editPost = (id) => {
        setform(postArray.filter(i => i.id === id)[0])
        setpostArray(postArray.filter(item => item.id !== id)); //jo id pass hoge usko filter kr k baki display krdy ga
    };

    const deletePost = (id) => {
        let c = confirm("Do you really want to delete this post?")
        if (c) {
            const updatedPosts = postArray.filter(item => item.id !== id);
            setpostArray(updatedPosts);
            localStorage.setItem("posts", JSON.stringify(updatedPosts));
        }
    };

    const handlePostChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }



    return (
        <div className="w-full bg-white shadow-xl">
            {/* University Banner */}
            <div className="relative h-64 w-full overflow-hidden">
                {image ? ( //ternary operator
                    <img
                        src={image}
                        alt={decodeURIComponent(universityName)}
                        className="w-full h-full object-cover object-center" //can use object-fit, cover, none
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-r from-zinc-900 to-red-200 flex items-center justify-center text-white text-center text-5xl font-extrabold">
                        {decodeURIComponent(universityName)}
                    </div>
                )}
                {/* Image Change Icon */}
                <label className="absolute bottom-4 right-4 bg-white p-2 rounded-full cursor-pointer hover:bg-gray-200">
                    <FaCamera className="text-gray-700 text-xl" />
                    <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                </label>
            </div>

            {/* //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

            {/* University Information */}
            <div className=" py-4 px-8 text-left">
                <h1 className="text-2xl font-extrabold">
                    {decodeURIComponent(universityName)}
                </h1>
                <p className="text-md text-gray-600 italic mb-4">
                    {decodeURIComponent(universityDescription)}
                </p>

                {/* //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

                {/* Write a post */}
                <div className="flex flex-col text-black gap-1 relative"> {/*Relative positioning*/}
                    <div className="relative"> {/* Wrapper for textarea and icon */}
                        <textarea
                            value={form.postDetail}
                            onChange={handlePostChange}
                            placeholder='Write something to make a post'
                            className='min-h-20 rounded-xl border border-gray-500 w-full p-2 align-text-top pr-10' /* Added pr-10 for right padding */
                            name="postDetail"
                            id="post"
                        />
                        <FaPaperclip className="absolute bottom-3 right-3 text-gray-500 text-xl cursor-pointer" />
                    </div>

                    <div className='flex justify-end px-1'>
                        <button onClick={savePost} className='flex items-center gap-1 bg-slate-200 hover:bg-slate-100 rounded-full px-6 py-2 mt-3 w-fit border border-slate-900 cursor-pointer'>
                            <lord-icon
                                src="https://cdn.lordicon.com/jgnvfzqg.json"
                                trigger="hover"
                                style={{ width: '24px', height: '24px' }}>
                            </lord-icon>
                            Post</button>
                    </div>
                    <br></br>
                    <br></br>
                </div>
            </div>

            {/* /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////*/}

            {/* Display posts */}

            <div className='postsList mx-8'>
                <div className="flex flex-col gap-4"> {/* Use flex-col to stack posts */}
                    {postArray.length === 0 ? (
                        <div>No posts to show.</div>
                    ) : (
                        postArray.map((item, index) => (
                            <div key={index} className="bg-zinc-50 rounded-xl border border-gray-500">
                                {/* Post Content */}
                                <div className="flex justify-between items-start p-2">
                                    <p className="min-h-20 p-2">{item.postDetail}</p>
                                    <div className="lordIcons flex py-2">
                                        <span className="editIcon" onClick={() => { editPost(item.id) }}>
                                            <lord-icon
                                                src="https://cdn.lordicon.com/gwlusjdu.json"
                                                trigger="hover"
                                                style={{ "width": "20px", "height": "20px" }}>
                                            </lord-icon>
                                        </span>
                                        <span className="deleteIcon cursor-pointer px-2" onClick={() => { deletePost(item.id) }}>
                                            <lord-icon
                                                src="https://cdn.lordicon.com/skkahier.json"
                                                trigger="hover"
                                                style={{ "width": "20px", "height": "20px" }}>
                                            </lord-icon>
                                        </span>
                                    </div>
                                </div>

                                {/* Like and Comment boxes */}
                                <div className="flex w-full justify-center">
                                    <div className="flex w-full gap-0.5">
                                        <span onClick={() => setCount((count) => count + 1)} className="flex gap-2 items-center justify-center bg-zinc-400 hover:bg-zinc-500 text-white py-2 text-center text-sm font-medium w-full rounded-bl-xl cursor-pointer"><FaThumbsUp className="h-4 w-4" />Like({count})</span>
                                        <span className="flex gap-2 items-center justify-center bg-zinc-400 hover:bg-zinc-500 text-white py-2 text-center text-sm font-medium w-full rounded-br-xl cursor-pointer"> <FaComment className="h-4 w-4" />
                                            Comment</span>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}

                </div>
            </div>
            {/* //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}

            {/* Call to Action */}
            <div className="mt-20 bg-gradient-to-r from-zinc-900 to-red-200 px-8 py-6 border-t flex justify-center rounded-b-md">
                <button className="bg-white text-black font-semibold py-3 px-8 rounded-full shadow-md transition duration-300 transform hover:scale-105 hover:bg-pink-100">
                    Contact Admin
                </button>
            </div>
        </div>
    );
};

export default UniversityDetail;
