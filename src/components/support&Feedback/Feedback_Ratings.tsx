import React from "react";
import star from "../../assets/Support&feedback/starIcon.png"; 
import { COLORS, FONTS } from "../../constant";
import SJProfileimg from "../../assets/Support&feedback/SJProfileimg.png"

interface FeedbackItem {
  name: string;
  company: string;
  comment: string;
  ticketId: string;
  category: string;
  agent: string;
  date: string;
  rating: number;
  image:string
}

const feedbackData: FeedbackItem[] = [
  {
    name: "Sarah Johnson",
    company: "Acme Corporation",
    comment:
      "Excellent support! Issue was resolved quickly and the team was very professional.",
    ticketId: "TKT-2024-0982",
    category: "Mobile App",
    agent: "Michael Chen",
    date: "2024-11-06 17:00:00",
    rating: 5,
    image: SJProfileimg, 
  },
  {
    name: "Amanda Garcia",
    company: "Innovation Labs",
    comment:
      "Very satisfied with the quick response and thorough resolution.",
    ticketId: "TKT-2024-0990",
    category: "Integration",
    agent: "David Wilson",
    date: "2024-11-09 12:00:00",
    rating: 5,
    image: SJProfileimg, 

  },
  {
    name: "Michael Brown",
    company: "TechStart Inc",
    comment:
      "Good resolution but took a bit longer than expected.",
    ticketId: "TKT-2024-0978",
    category: "Leave Management",
    agent: "Sarah Williams",
    date: "2024-11-06 10:00:00",
    rating: 4,
    image: SJProfileimg, 
  },
];

const CustomerFeedback: React.FC = () => {
  return (
  <div className="p-2">
    <div  className="rounded-lg p-6"
            style={{
              boxShadow: "0px 0px 15px 0px #0000001A",
              color: COLORS.grey,
            }}>
    
      <h2 className="" style={{ ...FONTS.card_headers }}>
        Recent Customer Feedback
      </h2>
      <p className="mb-4" style={{ ...FONTS.headers_description }}>
        Customer Satisfaction Ratings And Comments
      </p>

  
      <div className="space-y-4">
        {feedbackData.map((item, index) => (
          <div
            key={index}
            className=" rounded-xl shadow-sm  p-5 flex flex-col gap-4"
            style={{ boxShadow: "0px 0px 15px 0px #0000001A",}}
          >
            
            <div className="flex justify-between items-start">
              
              <div className="flex items-center gap-3">
                
<div className="w-10 h-10 rounded-full overflow-hidden shrink-0">
  <img
    src={item.image}     
    alt={item.name}
    className="w-full h-full object-cover"
  />
</div>

                <div>
                  <h4 className="" style={{...FONTS.Table_Header}}>{item.name}</h4>
                  <p className="" style={{...FONTS.headers_description}}>{item.company}</p>
                </div>
              </div>

            
              <div className="flex gap-1">
                {Array(item.rating)
                  .fill(0)
                  .map((_, i) => (
                    <img key={i} src={star} className="w-4 h-4" />
                  ))}
              </div>
            </div>

           
            <p className="" style={{...FONTS.large_card_description3}}>{item.comment}</p>

           
            <div className="flex flex-wrap items-center gap-5" style={{...FONTS.large_card_description1}}>
              <span>{item.ticketId}</span>
              <span>•</span>
              <span>{item.category}</span>
              <span>•</span>
              <span>Agent: {item.agent}</span>
              <span>•</span>
              <span>{item.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>  
  );
};

export default CustomerFeedback;
