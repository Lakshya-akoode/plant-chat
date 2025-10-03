"use client"; // Add this at the top
import Image from "next/image";

import { getStateTableData,deleteStateAPI } from "../../../api/state";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from 'react-toastify';

// import moment from 'moment';

const TableData = () => {
   const [stateList, setStateList] = useState([]);
    const router = useRouter();
  
    const fetchStateData = async () => {
      const response = await getStateTableData();
      if (response && response.data) {
        setStateList(response.data);
      } else {
        setStateList(response || []);
      }
    };
    const deleteState = async (id) => {
        const isConfirmed = window.confirm("Are you sure you want to delete this State?");
        if (!isConfirmed) return;
    
        try {
          const data = await deleteStateAPI(id); // 🔹 Call the API function
          
          // alert(data.message);
          toast.success(data.message);
          setStateList((prevStateList) => prevStateList.filter((state) => state._id !== id));
          //setTitle(""); // ✅ Reset input after success
        } catch (error) {
          alert("Failed to delete State.");
          //setError(error.message); // ❌ Show error if request fails
        }
      };
  let theadConent = [
    "State Name",
    "Country",
    "Date Published",
    "Status",
    "Action",
  ];

  let tbodyContent = stateList?.map((item) => (
    <tr key={item._id}>
      <td scope="row" className="align-middle">
        <div className="d-flex align-items-center">
          <h4 className="mb-0">{item.name || item.title}</h4>
        </div>
      </td>
      {/* End td */}

      <td className="align-middle">
        <div className="d-flex align-items-center">
          <h4 className="mb-0">{item.country_name || item.countryid?.title || item.countryid?.name || '-'}</h4>
        </div>
      </td>
      {/* End td */}

      <td className="align-middle">
        <div className="d-flex align-items-center">
          <h4 className="mb-0">
            {item.createdAt ? new Date(item.createdAt).toLocaleDateString('en-US', {
              month: 'short',
              day: '2-digit',
              year: 'numeric',
            }) : '-'}
          </h4>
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
            <button onClick={() => router.push(`/cmsadminlogin/edit-state/${item._id}`)}>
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
            <a href="#" onClick={() => deleteState(item._id)}>
              <span className="flaticon-garbage"></span>
            </a>
          </li>
        </ul>
      </td>
      {/* End td */}
    </tr>
  ));
useEffect(() => {
    fetchStateData();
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
