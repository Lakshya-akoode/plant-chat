"use client"; // Add this at the top
import Image from "next/image";
import properties from "../../../data/properties";
// import properties from "../../../api/city";
import { getCityTableData,deleteCityAPI } from "../../../api/city";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
// import moment from 'moment';
import { toast } from 'react-toastify';

const TableData = () => {
   const [cityList, setCityList] = useState([]);
    const router = useRouter();
  
    const fetchCityData = async () => {
      const response = await getCityTableData();
      if (response && response.data) {
        setCityList(response.data);
      } else {
        setCityList(response || []);
      }
    };
    const deleteCity = async (id) => {
        const isConfirmed = window.confirm("Are you sure you want to delete this city?");
        if (!isConfirmed) return;
    
        try {
          const data = await deleteCityAPI(id); // 🔹 Call the API function
          
          // alert(data.message);
           toast.success(data.message);
          setCityList((prevCityList) => prevCityList.filter((city) => city._id !== id));
          //setTitle(""); // ✅ Reset input after success
        } catch (error) {
          alert("Failed to delete city.");
          //setError(error.message); // ❌ Show error if request fails
        }
      };
  let theadConent = [
    "City Name",
    "Country",
    "State",
    "Date published",
    "Status",
    "Action",
  ];
  let tbodyContent = cityList?.map((item) => (
    <tr key={item._id}>
      <td scope="row" className="align-middle">
        <div className="d-flex align-items-center">
          <h4 className="mb-0">{item.name || item.title}</h4>
        </div>
      </td>
      <td className="align-middle">
        <div className="d-flex align-items-center">
          <h4 className="mb-0">{item.country_name || item.countryid?.title || item.countryid?.name || '-'}</h4>
        </div>
      </td>
      <td className="align-middle">
        <div className="d-flex align-items-center">
          <h4 className="mb-0">{item.state_name || item.stateid?.title || item.stateid?.name || '-'}</h4>
        </div>
      </td>
      <td className="align-middle">
        <div className="d-flex align-items-center">
          <h4 className="mb-0">{new Date(item.createdAt).toLocaleDateString('en-US', {
            month: 'short',
            day: '2-digit',
            year: 'numeric',
          })}</h4>
        </div>
      </td>
      <td className="align-middle">
        <span className={`status_tag ${item.status ? 'badge2' : 'badge'}`}>
          {item.status ? "Active" : "Inactive"}
        </span>
      </td>
      <td className="align-middle">
        <ul className="view_edit_delete_list mb0 d-flex align-items-center">
          <li
            className="list-inline-item"
            data-toggle="tooltip"
            data-placement="top"
            title="Edit"
          >
            <button onClick={() => router.push(`/cmsadminlogin/edit-city/${item._id}`)}>
              <span className="flaticon-edit"></span>
            </button>
          </li>
          <li
            className="list-inline-item"
            data-toggle="tooltip"
            data-placement="top"
            title="Delete"
          >
            <a href="#" onClick={() => deleteCity(item._id)}>
              <span className="flaticon-garbage"></span>
            </a>
          </li>
        </ul>
      </td>
    </tr>
  ));
useEffect(() => {
    fetchCityData();
  }, []); 
  return (
    <>
      <table className="table">
        <thead className="thead-light">
          <tr>
            {theadConent.map((value, i) => (
              <th scope="col" key={i}>
                {value}
              </th>
            ))}
          </tr>
        </thead>
        {/* End theaad */}

        <tbody>{tbodyContent}</tbody>
      </table>
    </>
  );
};

export default TableData;
