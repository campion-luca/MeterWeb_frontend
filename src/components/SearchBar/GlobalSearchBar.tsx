import { AutoComplete, Input } from 'antd';
import { useNavigate } from 'react-router-dom';
import { menuItems, contenutiPerTitle } from '../../data/menuData';
import { SearchOutlined } from '@ant-design/icons';

const { Search } = Input;

const GlobalSearchBar = () => {
  const navigate = useNavigate();

  const allItems = [
    ...menuItems.map(item => ({ title: item.title, path: item.path })),
    ...Object.values(contenutiPerTitle).flat().map(item => ({ title: item.title, path: item.path })),
  ];

  const handleSelect = (value: string) => {
    const selectedItem = allItems.find(item => item.title === value);
    if (selectedItem) {
      navigate(selectedItem.path);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
      <AutoComplete
        style={{ width: 400, maxWidth: '90%' }}
        options={allItems.map(item => ({ value: item.title }))}
        onSelect={handleSelect}
        filterOption={(inputValue, option) =>
          !!option && option.value.toLowerCase().includes(inputValue.toLowerCase())
        }
      >
        <Search placeholder="Cerca ovunque" enterButton={<SearchOutlined />} allowClear />
      </AutoComplete>
    </div>
  );
};

export default GlobalSearchBar;
