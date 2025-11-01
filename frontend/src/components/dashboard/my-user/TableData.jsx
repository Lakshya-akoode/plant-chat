"use client";
import Image from "next/image";
import { getUsersApi } from "../../../api/user";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const TableData = ({ 
  filters = {}, 
  currentPage = 1, 
  pageSize = 10, 
  onUserListChange, 
  onTotalCountChange 
}) => {
   const [userList, setUserList] = useState([]);
   const [loading, setLoading] = useState(false);
    const router = useRouter();
  
    const fetchUserData = async () => {
      setLoading(true);
      try {
        const data = await getUsersApi({
          ...filters,
          page: currentPage,
          limit: pageSize
        });
  
        setUserList(data);
        if (onUserListChange) onUserListChange(data.items || []);
        if (onTotalCountChange) onTotalCountChange(data.totalCount || 0);
      } catch (error) {
        console.error('Error fetching user data:', error);
        setUserList({ items: [], totalCount: 0 });
        if (onUserListChange) onUserListChange([]);
        if (onTotalCountChange) onTotalCountChange(0);
      } finally {
        setLoading(false);
      }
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
    "Logs",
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
        <button 
          className="btn btn-sm"
          style={{ backgroundColor: '#5cb85c', color: 'white', border: 'none' }}
          onClick={() => router.push(`/cmsadminlogin/edit-logs/${item._id}`)}
          title="View Logs"
        >
          View
        </button>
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
  }, [filters, currentPage, pageSize]);

  if (loading) {
    return (
      <div className="text-center py-4">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading users...</p>
      </div>
    );
  }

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