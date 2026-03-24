const express = require('express');
const express_app = express();
const base64Img = require('base64-img');
const bodyParser = require('body-parser');
const cors = require('cors');
const port = 5156;

/**
 * Express App
 */
express_app.use(cors());
// './src/server/public'
express_app.use(express.static('./src/assets/images/company_logos'));
express_app.use(bodyParser.json({limit: '50mb', name: 'default'}));

express_app.post('/uploads', (req, res) => {
    const image = req.body;

    console.info('UPLOAD _req.body:', image);

    /* base64Img(): https://www.npmjs.com/package/base64-img */
    base64Img.img(
        image.blob,
        './src/assets/images/company_logos',
        image.name,
        function (err, filepath) {
            const pathArr = filepath.split('/');
            const fileName = pathArr[pathArr.length - 1];

            res.status(200).json({
                success: true,
                url: `http://127.0.0.1:${port}/${fileName}`,
                name: `${fileName}`,
            });
        },
    );
});

express_app.listen(port, () => {
    console.info(`listening for uploads on ${port}`);
});
