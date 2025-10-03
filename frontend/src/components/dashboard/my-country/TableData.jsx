"use client"; // Add this at the top
import Image from "next/image";
import { getCountryTableData,deleteCountryAPI } from "../../../api/country";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from 'react-toastify';
// import moment from 'moment';

const TableData = () => {
   const [countryList, setCountryList] = useState([]);
    const router = useRouter();
  
    const fetchCountryData = async () => {
      const response = await getCountryTableData();
      if (response && response.data) {
        setCountryList(response.data);
      } else {
        setCountryList(response || []);
      }
    };
    const deleteCountry = async (id) => {
        const isConfirmed = window.confirm("Are you sure you want to delete this Country?");
        if (!isConfirmed) return;
    
        try {
          const data = await deleteCountryAPI(id); // 🔹 Call the API function
          
          // alert(data.message);
          toast.success(data.message);
          setCountryList((prevCountryList) => prevCountryList.filter((country) => country._id !== id));
          //setTitle(""); // ✅ Reset input after success
        } catch (error) {
          alert("Failed to delete Country.");
          //setError(error.message); // ❌ Show error if request fails
        }
      };
  let theadConent = [
    "Listing Title",
    "Phone Code",
    "Currency Code",
    "Status",
    "Action",
  ];
  let tbodyContent = countryList?.map((item) => (
    <tr key={item._id}>
      <td scope="row" className="align-middle">
        <div className="d-flex align-items-center">
          <h4 className="mb-0">{item.name || item.title}</h4>
        </div>
      </td>
      {/* End td */}

      <td className="align-middle">
        <div className="d-flex align-items-center">
          <h4 className="mb-0">{item.phonecode || '-'}</h4>
        </div>
      </td>
      {/* End td */}

      <td className="align-middle">
        <div className="d-flex align-items-center">
          <h4 className="mb-0">{item.currency || '-'}</h4>
        </div>
      </td>
      {/* End td */}

      <td className="align-middle">
        <span className={`status_tag ${item.status ? 'badge2' : 'badge'}`}>
          {item.status ? "Active" : "Inactive"}
        </span>
      </td>
      {/* End td */}

      <td className="align-middle">
        <ul className="view_edit_delete_list mb0 d-flex align-items-center">
          <li
            className="list-inline-item"
            data-toggle="tooltip"
            data-placement="top"
            title="Edit"
          >
            <button onClick={() => router.push(`/cmsadminlogin/edit-country/${item._id}`)}>
              <span className="flaticon-edit"></span>
            </button>
          </li>
          {/* End li */}

          <li
            className="list-inline-item"
            data-toggle="tooltip"
            data-placement="top"
            title="Delete"
          >
            <a href="#" onClick={() => deleteCountry(item._id)}>
              <span className="flaticon-garbage"></span>
            </a>
          </li>
        </ul>
      </td>
      {/* End td */}
    </tr>
  ));
useEffect(() => {
    fetchCountryData();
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
