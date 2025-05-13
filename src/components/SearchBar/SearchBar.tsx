import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

const { Search } = Input;

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string; // opzionale per rendere la SearchBar più riutilizzabile
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange, placeholder = 'Cerca nel menù' }) => {
  return (
    <div style={{ marginTop: 24, marginBottom: 16, textAlign: 'center' }}>
      <Search
        placeholder={placeholder}
        allowClear
        enterButton={<SearchOutlined />}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: 400,
          maxWidth: '90%',
        }}
      />
    </div>
  );
};

export default SearchBar;
