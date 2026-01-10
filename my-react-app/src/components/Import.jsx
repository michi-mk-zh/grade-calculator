function Import(){
    return (
        <div>
            <div className={"w-1/4 border-2 rounded-md bg-[#DAF7DC] p-5"}>
                <label className=" block mb-2.5 text-sm font-medium text-heading" htmlFor="file_input">Upload file</label>
                <input className=" file:pr-4 file:border file:bg-[#a4bef3] file:rounded-s-xl file:py-1 file:pl-2 file:cursor-pointer border rounded-xl hover:border-[#9EE493]  text-sm rounded-base block w-full shadow-xs placeholder:text-gray-500"
                       aria-describedby="file_input_help"
                       id="file_input"
                       type="file"/>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-300" id="file_input_help">JSON only</p>
            </div>
        </div>
    )
}

export default Import;