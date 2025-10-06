"use client";
import Image from "next/image";
import { getUsersApi } from "../../../api/user";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const TableData = () => {
   const [userList, setUserList] = useState([]);
    const router = useRouter();
  
    const fetchUserData = async () => {
      const data = await getUsersApi();
  
      setUserList(data);
    };
    
    // const deleteUser = async (id) => {
    //     const isConfirmed = window.confirm("Are you sure you want to delete this User?");
    //     if (!isConfirmed) return;
    
    //     try {
    //       const data = await deleteUserAPI(id); 
          
    //       alert(data.message);
    //       setUserList((prevUserList) => prevUserList.filter((user) => user._id !== id));
    //     } catch (error) {
    //       alert("Failed to delete User.");
    //     }
    //   };
  const theadContent = [
    "Listing Title",
    "User Email",
    "Status",
    "Action",
  ];
  const tbodyContent = userList?.items?.map((item) => (
    <tr key={item._id}>
      <td scope="row" className="py-2 px-3 align-middle">
        <div className="d-flex align-items-center">
          <h4 className="mb-0 fw-normal">{item.name}</h4>
        </div>
      </td>

      <td className="py-2 px-3 align-middle">
        <span className="text-dark">{item.email}</span>
      </td>

      <td className="py-2 px-3 align-middle">
        <span className={`status_tag ${item.isEmailVerified && item.isPhoneVerified ? 'badge2' : 'badge'}`}>
          {item.isEmailVerified && item.isPhoneVerified ? "Verified" : "Basic"}
        </span>
      </td>

      <td className="py-2 px-3 align-middle">
        <div className="d-flex align-items-center">
          <button 
            className="btn btn-sm btn-outline-secondary"
            onClick={() => router.push(`/cmsadminlogin/edit-user/${item._id}`)}
            title="Edit"
          >
            <span className="flaticon-edit"></span>
          </button>
        </div>
      </td>
    </tr>
  )) || [];
useEffect(() => {
    fetchUserData();
  }, []); 
  return (
    <>
      <table className="table">
        <thead className="thead-light">
          <tr>
            {theadContent.map((value, i) => (
              <th scope="col" key={i} className="py-2 px-3 align-middle">
                {value}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{tbodyContent}</tbody>
      </table>
    </>
  );
};

export default TableData;
