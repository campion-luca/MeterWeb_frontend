import { Table, Typography } from "antd";
import { useEffect, useState } from "react";
import { getCompanies } from "../api/companiesAPi";
import type { Company } from "../api/companiesAPi";

const { Title } = Typography;

const CompanyPage = () => {
    const [companies, setCompanies] = useState<Company[]>([]);
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        const fetchCompanies = async () => {
            setLoading(true);
            try {
                const data = await getCompanies();
                setCompanies(data);
            } catch (error) {
                console.error("Errore nel recupero delle aziende:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCompanies();
    }, []);

    const columns = [
        {
            title: "Codice Azienda",
            dataIndex: "company_code",
            key: "company_code",
        },
        {
            title: "Nome Azienda",
            dataIndex: "company_name",
            key: "company_name",
        },
        {
            title: "Email",
            dataIndex: "email",
            key: "email",
        },
        {
            title: "Telefono",
            dataIndex: "phone",
            key: "phone",
        },
    ];

    return (
        <div style={{ padding: 24 }}>
            <Title level={2}>Elenco Aziende</Title>
            <Table
                dataSource={companies}
                columns={columns}
                rowKey="company_code"
                loading={loading}
                pagination={{ pageSize: 5 }}
            />
        </div>
    );
};

export default CompanyPage;
