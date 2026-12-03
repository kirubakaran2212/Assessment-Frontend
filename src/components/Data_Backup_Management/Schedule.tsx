import Settings from "../../assets/Settings.png";
import first from "../../assets/DailyCard FirstIcon.png";
import Second from "../../assets/Sheld_DailyCard.png";
import third from "../../assets/Thunder_DailyCard.png";

const Schedule = () => {
    const scheduleData = [
        {
            title1: "Daily Full Backup",
            title2: "Full Backup",
            frequency: "Daily",
            schedule: "Everyday at 2.00 AM",
            lastRun: "2024-11-25 02:00:00",
            nextRun: "Everyday at 2.00 AM",
            retention: "90 Days",
            encrypted: true,
            compressed: true,
        },
         {
            title1: "Daily Full Backup",
            title2: "Archive",
            frequency: "Daily",
            schedule: "Everyday at 2.00 AM",
            lastRun: "2024-11-25 02:00:00",
            nextRun: "Everyday at 2.00 AM",
            retention: "90 Days",
            encrypted: true,
            compressed: true,
        },
         {
            title1: "Daily Full Backup",
            title2: "Transaction Log",
            frequency: "Daily",
            schedule: "Everyday at 2.00 AM",
            lastRun: "2024-11-25 02:00:00",
            nextRun: "Everyday at 2.00 AM",
            retention: "90 Days",
            encrypted: true,
            compressed: true,
        },
         {
            title1: "Daily Full Backup",
            title2: "Full Backup",
            frequency: "Daily",
            schedule: "Everyday at 2.00 AM",
            lastRun: "2024-11-25 02:00:00",
            nextRun: "Everyday at 2.00 AM",
            retention: "90 Days",
            encrypted: true,
            compressed: true,
        },
    ];

     const getStatusColor = (title2: string) => {
        if (title2 === "Full Backup") return " text-[#193CB8] bg-[#DBEAFE] rounded-lg ";
        if (title2 === "Archive") return " text-[#973C00] bg-[#FEF3C6] rounded-lg ";
        if (title2 === "Transaction Log") return " text-[#016630] bg-[#DCFCE7] rounded-lg ";
        return "";
    };

    return (
        <div className="shadow-2xl">
            <div className="flex flex-col p-3 md:flex-row justify-between items-start mb-2 gap-2 ">
                <div>
                    <h1 className="text-xl font-semibold text-gray-900">Backup Schedules</h1>
                    <p className="text-sm text-gray-500 mt-2">Automated Backup Job Configurations</p>
                </div>

                <div className="flex flex-col p-1 bg-[#1D1D25] rounded-lg  text-white md:flex-row w-full md:w-auto">
                    <img className="w-10 p-1.5" src={Settings} alt="" />
                    <button className="p-2 rounded-lg shadow-sm flex items-center gap-2">
                        Configure Schedule
                    </button>
                </div>
            </div>

           <div className="p-5">
             {scheduleData.map((item, index) => (
                <div key={index} className="shadow-sm p-4 mb-4 rounded-lg">
                    <div className="flex flex-col gap-4">

                        <div className="flex flex-wrap items-center gap-7">
                            <p className="whitespace-nowrap">{item.title1}</p>
                            <p className={`items-center px-3  ${getStatusColor(item.title2)}`}>{item.title2}</p>

                            <label className="relative inline-block w-12 h-6 cursor-pointer">
                                <input type="checkbox" className="sr-only peer" />
                                <span className="absolute inset-0 bg-gray-300 rounded-full peer-checked:bg-[#4C4C4C] transition-colors"></span>
                                <span
                                    className="absolute left-1  top-1 w-4 h-4 bg-white rounded-full shadow-md 
                                    transition-transform peer-checked:translate-x-6"
                                ></span>
                            </label>
                        </div>

                        <div className="flex flex-col justify-between sm:flex-row sm:flex-wrap gap-4 sm:gap-6 text-sm">
                            <div>
                                <p className="font-medium">Frequency</p>
                                <p>{item.frequency}</p>
                            </div>
                            <div>
                                <p className="font-medium">Schedule</p>
                                <p>{item.schedule}</p>
                            </div>
                            <div>
                                <p className="font-medium">Last Run</p>
                                <p>{item.lastRun}</p>
                            </div>
                            <div>
                                <p className="font-medium">Next Run</p>
                                <p>{item.nextRun}</p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-5">
                            <p className="flex gap-1.5 items-center">
                                <img src={first} alt="" className="w-5 h-5" />
                                Retention : {item.retention}
                            </p>

                            {item.encrypted && (
                                <p className="flex gap-1.5 items-center">
                                    <img src={Second} alt="" className="w-5 h-5" />
                                    Encrypted
                                </p>
                            )}

                            {item.compressed && (
                                <p className="flex gap-1.5 items-center">
                                    <img src={third} alt="" className="w-5 h-5" />
                                    Compressed
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            ))}
           </div>
        </div>
    );
};

export default Schedule;
