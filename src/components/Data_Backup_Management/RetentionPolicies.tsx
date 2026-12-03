import { useState } from "react";
import searchimg from "../../assets/search-normal.png";
import View from "../../assets/View.png";
import TickIcon from "../../assets/TickIconTable.png";

const RetentionPolicies = () => {
    const [data] = useState([
        {
            id: "N001",
            type: "Full Backup",
            status: "Completed",
            date: "10-10-2025",
            time: "12.30 pm",
            duration: "18m 32s",
            size: "10GB",
            records: "23,344",
        },
        {
            id: "N002",
            type: "Incremental",
            status: "Resolved",
            date: "10-10-2025",
            time: "12.30 pm",
            duration: "18m 32s",
            size: "10GB",
            records: "23,344",
        },
        {
            id: "N003",
            type: "Medium",
            status: "In Progress",
            date: "10-10-2025",
            time: "12.30 pm",
            duration: "18m 32s",
            size: "10GB",
            records: "23,344",
        },
    ]);

    const getStatusColor = (status: string) => {
        if (status === "Completed") return " text-[#00A63E] bg-[#00A63E1A] rounded-lg ";
        if (status === "In Progress") return " text-[#E7000B] bg-[#E7000B1A] rounded-lg ";
        if (status === "Resolved") return " text-[#8B5CF6] bg-[#8B5CF61A] rounded-lg ";
        return "";
    };

    const getTypeColor = (status: string) => {
        if (status === "Full Backup") return "  text-[#2B7FFF] bg-[#2B7FFF1A] rounded-lg ";
        if (status === "Medium") return " text-[#F59E0B] bg-[#F59E0B1A] rounded-lg ";
        if (status === "Incremental") return " text-[#8B5CF6] bg-[#8B5CF61A] rounded-lg ";
        return "";
    };
    return (
        <div>

            <div className="flex flex-col md:flex-row justify-between items-start mb-6 gap-4">
                <div>
                    <h1 className="text-xl font-semibold text-gray-900">
                        Retention Polycies
                    </h1>
                    <p className="text-sm text-gray-500 mt-2">
                        Automated Backup Recovery And Data Retention Policies
                    </p>
                </div>

                <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
                    <button className="px-4 py-2 bg-white rounded-lg shadow-sm flex items-center gap-2 text-gray-700">
                        {/* <img className="w-5 h-5" src={refresh} /> */}
                        Add Policy
                    </button>

                </div>
            </div>

            {/* <div className="flex flex-col md:flex-row justify-between items-center mt-5 gap-4">
                <div className="relative w-full md:w-1/3 md:max-w-xs">
                    <span className="absolute left-3 top-2.5 text-gray-400">
                        <img src={searchimg} alt="search" className="w-4 h-4" />
                    </span>
                    <input
                        className="pl-10 pr-4 py-2 bg-[#4C4C4C0D]  rounded-lg shadow-sm w-full
             focus:outline-none focus:ring-2 focus:ring-[#4C4C4C]"

                        placeholder="Search"
                    />
                </div>

                <div className="flex gap-2 w-full md:w-auto">
                    <select
                        className="px-4 py-2 bg-[#4C4C4C0D] rounded-lg shadow-sm w-full md:w-40
                       focus:outline-none focus:ring-0 focus:border-transparent"
                    >
                        <option>All Types</option>
                    </select>
                </div>
            </div> */}


            <div className="p-2 shadow-md rounded-xl">
                <div className="mt-6">
                    <div className="w-full overflow-x-auto block">
                        <table className="min-w-full  text-sm sm:text-base border-separate border-spacing-y-1">
                            <thead>
                                <tr className=" bg-[#F9F9F9] text-left">
                                    <th className="p-2  ">Ticket ID</th>
                                    <th className="p-2 ">Type</th>
                                    <th style={{ paddingLeft: "15px" }} className="p-2 ">Status</th>
                                    <th style={{ paddingLeft: "45px" }} className="p-2 ">Start Time</th>
                                    <th className="p-2 ">Duration</th>
                                    <th className="p-2 ">Size</th>
                                    <th className="p-2 ">Records</th>
                                    <th className="p-2 ">Verification</th>
                                    <th className="p-2 "></th>
                                </tr>
                            </thead>

                            <tbody>
                                {data.map((item) => (
                                    <tr key={item.id} className="">
                                        <td className="p-2 ">{item.id}</td>
                                        <td className="w-10">
                                            <div className={`items-center p-2  ${getTypeColor(item.type)}`}>
                                                {item.type}
                                            </div>
                                        </td>
                                        <td style={{ paddingLeft: "15px" }} className="w-10">
                                            <div className={`items-center p-2  ${getStatusColor(item.status)}`}>
                                                {item.status}
                                            </div>
                                        </td>
                                        <td style={{ paddingLeft: "45px" }} className="p-2 ">{item.date} {item.time}</td>
                                        <td className="p-2 ">{item.duration}</td>
                                        <td className="p-2 ">{item.size}</td>
                                        <td className="p-2 ">{item.records}</td>
                                        <td className="p-2 "><img src={TickIcon} alt="" style={{ width: "25px" }} /></td>
                                        <td className="p-2 cursor-pointer w-20">
                                            <img src={View} alt="" />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                </div>
            </div>

        </div>
    )
}

export default RetentionPolicies