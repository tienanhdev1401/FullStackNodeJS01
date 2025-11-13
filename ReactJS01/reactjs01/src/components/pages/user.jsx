import { notification, Table } from 'antd';
import { useEffect, useState } from 'react';
import { getUserApi } from '../../util/api';

const UserPage = () => {
  const [dataSource, setDataSource] = useState([]);

  useEffect(() => {
    const fetchUser = async () => {
      const res = await getUserApi();
      if (res?.message) {
        notification.error({
          message: "Unauthorized",
          description: res.message
        })
      } else {
        setDataSource(res)
      }
    }
    fetchUser();
  }, [])

  const columns = [
    {
      title: 'id',
      dataIndex: '_id',
    },
    {
      title: 'email',
      dataIndex: 'email',
    },
    {
      title: 'name',
      dataIndex: 'name',
    },
    {
      title: 'Role',
      dataIndex: 'role',
    }
  ];

  return (
    <div style={{ padding: 30 }}>
      <Table
        bordered
        dataSource={dataSource}
        columns={columns}
        rowKey={"_id"}
      />
    </div>
  )
}

export default UserPage;
