import { useState } from "react";

const DescriptionBox = () => {
  const [activeTab, setActiveTab] = useState("description");

  return (
    <div className="max-w-[1100px] h-100 mb-10 mx-auto mt-12 border border-gray-200 rounded-1xl shadow-sm bg-white">

      {/* Tabs */}
      <div className="flex border-b border-gray-200">

        <button
          onClick={() => setActiveTab("description")}
          className={`relative px-6 py-4 text-sm font-medium transition ${
            activeTab === "description"
              ? "text-black"
              : "text-gray-500 hover:text-black"
          }`}
        >
          Description

          {/* Active underline animation */}
          {activeTab === "description" && (
            <span className="absolute left-0 bottom-0 w-full h-[2px] bg-black rounded-full"></span>
          )}
        </button>

        <button
          onClick={() => setActiveTab("reviews")}
          className={`relative px-6 py-4 text-sm font-medium transition ${
            activeTab === "reviews"
              ? "text-black"
              : "text-gray-500 hover:text-black"
          }`}
        >
          Reviews (122)

          {activeTab === "reviews" && (
            <span className="absolute left-0 bottom-0 w-full h-[2px] bg-black rounded-full"></span>
          )}
        </button>

      </div>

      {/* Content */}
      <div className="p-6 text-sm text-gray-600 leading-relaxed">

        {activeTab === "description" && (
          <div className="space-y-4">
            <p>
      Lorem ipsum dolor sit amet, consectetur adipisicing elit. Odit adipisci illo voluptatum ratione. Quod recusandae dignissimos mollitia nemo error adipisci omnis, sunt veniam, eaque odit vero cumque architecto ab similique?
      Saepe modi placeat in amet? Quisquam vel earum obcaecati unde dignissimos inventore quod excepturi non nihil consequuntur cum quia pariatur minus assumenda itaque impedit amet temporibus, quas quae sequi. Odio!
      Debitis, aut numquam. Maiores sapiente autem, aliquam neque accusamus nulla. Facilis, sequi atque itaque maiores odit eum vitae asperiores distinctio fugit veritatis possimus nulla enim totam velit nam inventore praesentium?
            </p>

            <p>
             Lorem ipsum dolor sit amet consectetur adipisicing elit. Id nesciunt placeat eveniet, similique illo laboriosam sed provident, consectetur vitae maiores cum pariatur explicabo earum nostrum. Nostrum perferendis ducimus nesciunt magni.
             Aut repellendus debitis labore reiciendis dignissimos incidunt molestias cupiditate eaque natus odio nisi, impedit eos dolorum expedita laboriosam mollitia culpa laudantium dolores ullam? Cupiditate doloribus aut perferendis! Ipsa, itaque exercitationem.
             Neque molestiae dignissimos odit eos laborum autem ea quidem incidunt aut id magni amet aspernatur est et officiis, veritatis nisi ex hic unde magnam fugit ipsa architecto voluptas. Harum, fugit.
            </p>
          </div>
        )}

        {activeTab === "reviews" && (
          <p className="text-gray-500 italic">
            No reviews yet. Be the first to review this product.
          </p>
        )}

      </div>

    </div>
  );
};

export default DescriptionBox;