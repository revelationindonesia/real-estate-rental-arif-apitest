const express = require('express');
const { ethers } = require('ethers');

const router = express.Router();

router.get('/arifapitest', async (req, res) => {
    try {
        // RPC Ethereum mainnet publik (tanpa API key)
        const provider = new ethers.JsonRpcProvider(
            'https://ethereum-rpc.publicnode.com'
        );

        // Contoh: DAI Stablecoin contract di Ethereum mainnet
        const contractAddress =
            '0x6b175474e89094c44da98b954eedeac495271d0f';

        // Ambil bytecode kontrak (info dasar smart contract)
        const code = await provider.getCode(contractAddress);
        const isContract = code && code !== '0x';

        console.log('===== ARIF API TEST =====');
        console.log('Address    :', contractAddress);
        console.log('IsContract :', isContract);
        console.log('CodeLength :', code.length);

        // Semua dikirim sebagai string / boolean, TANPA BigInt
        return res.json({
            address: contractAddress,
            isContract: Boolean(isContract),
            codeLength: String(code.length),
            codePreview: code.slice(0, 66), // potongan awal bytecode
        });
    } catch (error) {
        console.error('ARIF API TEST ERROR:', error);
        return res.status(500).json({ error: String(error) });
    }
});

module.exports = router;
