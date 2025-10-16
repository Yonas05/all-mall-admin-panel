import * as React from 'react';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableFooter from '@mui/material/TableFooter';
import TableHead from '@mui/material/TableHead';
import { useEffect, useState } from 'react';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import FirstPageIcon from '@mui/icons-material/FirstPage';
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';
import LastPageIcon from '@mui/icons-material/LastPage';
import { useNavigate } from 'react-router-dom';

function TablePaginationActions(props) {
    const theme = useTheme();
    const { count, page, rowsPerPage, onPageChange } = props;



    const handleFirstPageButtonClick = (event) => onPageChange(event, 0);
    const handleBackButtonClick = (event) => onPageChange(event, page - 1);
    const handleNextButtonClick = (event) => onPageChange(event, page + 1);
    const handleLastPageButtonClick = (event) =>
        onPageChange(event, Math.max(0, Math.ceil(count / rowsPerPage) - 1));


    return (
        <Box sx={{ flexShrink: 0, ml: 2.5, mr: 1 }}>
            <IconButton
                onClick={handleFirstPageButtonClick}
                disabled={page === 0}
                aria-label="first page"
                size="large"
            >
                {theme.direction === 'rtl' ? <LastPageIcon /> : <FirstPageIcon />}
            </IconButton>
            <IconButton
                onClick={handleBackButtonClick}
                disabled={page === 0}
                aria-label="previous page"
                size="large"
            >
                {theme.direction === 'rtl' ? <KeyboardArrowRight /> : <KeyboardArrowLeft />}
            </IconButton>
            <IconButton
                onClick={handleNextButtonClick}
                disabled={page >= Math.ceil(count / rowsPerPage) - 1}
                aria-label="next page"
                size="large"
            >
                {theme.direction === 'rtl' ? <KeyboardArrowLeft /> : <KeyboardArrowRight />}
            </IconButton>
            <IconButton
                onClick={handleLastPageButtonClick}
                disabled={page >= Math.ceil(count / rowsPerPage) - 1}
                aria-label="last page"
                size="large"
            >
                {theme.direction === 'rtl' ? <FirstPageIcon /> : <LastPageIcon />}
            </IconButton>
        </Box>
    );
}

function createData(name, brand, price, description, image, quantity) {
    return { name, brand, price, description, image, quantity };
}


export default function CustomPaginationActionsTable() {
    const [page, setPage] = React.useState(0);
    const [rowsPerPage, setRowsPerPage] = React.useState(15);
    const [rows, setRows] = useState([]);
    useEffect(() => {
        fetch('http://localhost:3500/inventory')
            .then((response) => response.json())
            .then((data) => setRows(data))
            .catch((error) => console.error('Error fetching data:', error));
    }, []);
    // To avoid layout jump when last page has fewer rows
    const emptyRows = page > 0 ? Math.max(0, (1 + page) * rowsPerPage - rows.length) : 0;

    const handleChangePage = (event, newPage) => setPage(newPage);
    const navigate = useNavigate();
    const handleClick = (id) => {
        const confirmDelete = window.confirm('Are you sure you want to remove this item?');
        if (confirmDelete) {
            fetch(`http://localhost:3500/inventory/${id}`, {
                // Navigate to a dynamic route with the id
                method: 'DELETE',
            })
                .then((response) => {
                })
                .then(() => {
                    const remaining = rows.filter(row => row._id !== id);
                    setRows(remaining);
                })
                .catch((error) => console.error('Error deleting item:', error));
        };
    }

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    return (
        <Box
            sx={{
                mt: 15, // margin top
                mx: 10, // margin left and right
                minWidth: 800,

            }}
        >
            <TableContainer component={Paper} elevation={4}>
                <Table sx={{}} aria-label="custom pagination table">
                    <TableHead>
                        <TableRow sx={{}}>
                            <TableCell sx={{ fontWeight: 'bold', color: 'primary.dark' }}>Name</TableCell>
                            <TableCell sx={{ fontWeight: 'bold', color: 'primary.dark' }}>  Brand
                            </TableCell>
                            <TableCell
                                sx={{ fontWeight: 'bold', color: 'primary.dark' }}
                            >
                                Description
                            </TableCell>
                            <TableCell sx={{ fontWeight: 'bold', color: 'primary.dark' }}>Price</TableCell>
                            <TableCell sx={{ fontWeight: 'bold', color: 'primary.dark' }}>  Quantity
                            </TableCell>
                            <TableCell
                                sx={{ fontWeight: 'bold', color: 'primary.dark' }}
                            >
                                Image
                            </TableCell>
                            <TableCell
                                sx={{ fontWeight: 'bold', color: 'primary.dark' }}
                            >
                                Action
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {(rowsPerPage > 0
                            ? rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                            : rows
                        ).map((row) => (
                            <TableRow key={rows.id} hover>
                                <TableCell component="th" scope="row">
                                    {row.name}
                                </TableCell>
                                <TableCell component="th" scope="row">
                                    {row.brand}
                                </TableCell>
                                <TableCell
                                    component="th" scope="row">
                                    {row.description}
                                </TableCell>
                                <TableCell
                                    component="th" scope="row">
                                    {row.price}
                                </TableCell>
                                <TableCell component="th" scope="row">
                                    {row.quantity}
                                </TableCell>
                                <TableCell component="th" scope="row">

                                    <img src={row.image} alt={row.name} style={{ width: '50px' }} />
                                   

                                </TableCell>
                                <TableCell component="th" scope="row">
                                    <button  onClick={() => handleClick(row._id)

                                    }
                                        style={{
                                            backgroundColor: '#ff4d4d',
                                            border: 'none',
                                            color: 'black'
                                        }}>Remove</button>
                                    <button success
                                        style={{
                                            marginLeft: '25%',
                                            width: '30%',
                                            backgroundColor: '#4CAF50',
                                            border: 'none',
                                            color: 'black'
                                        }}>Edit</button>

                                </TableCell>
                            </TableRow>
                        ))}
                        {emptyRows > 0 && (
                            <TableRow style={{ height: 53 * emptyRows }}>
                                <TableCell colSpan={3} />
                            </TableRow>
                        )}
                    </TableBody>
                    <TableFooter>
                        <TableRow>
                            <TablePagination
                                rowsPerPageOptions={[5, 10, 25, { label: 'All', value: -1 }]}
                                colSpan={3}
                                count={rows.length}
                                rowsPerPage={rowsPerPage}
                                page={page}
                                SelectProps={{
                                    inputProps: {
                                        'aria-label': 'rows per page',
                                    },
                                    native: true,
                                }}
                                onPageChange={handleChangePage}
                                onRowsPerPageChange={handleChangeRowsPerPage}
                                ActionsComponent={TablePaginationActions}
                            />
                        </TableRow>
                    </TableFooter>
                </Table>
            </TableContainer>
        </Box>
    );
}
