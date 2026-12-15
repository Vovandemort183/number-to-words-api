
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const numberToWords = require('./numberToWords');

const app = express();
const PORT = 3000;

const swaggerDocument = {
    openapi: '3.0.0',
    info: {
        title: 'Number to Words API',
        version: '1.0.0',
        description: 'Преобразование целых чисел в слова на русском языке'
    },
    servers: [
        {
            url: 'http://localhost:3000'
        }
    ],
    paths: {
        '/convert': {
            post: {
                summary: 'Преобразовать число в слова',
                description: 'Принимает строку со знаковым целым числом и возвращает его текстовое представление.',
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                required: ['number'],
                                properties: {
                                    number: {
                                        type: 'string',
                                        example: '-1211',
                                        description: 'Знаковое целое число в виде строки'
                                    }
                                }
                            }
                        }
                    }
                },
                responses: {
                    '200': {
                        description: 'Число успешно преобразовано',
                        content: {
                            'application/json': {
                                example: {
                                    number: '-1211',
                                    words: 'минус одна тысяча двести одиннадцать'
                                }
                            }
                        }
                    },
                    '400': {
                        description: 'Некорректные входные данные'
                    }
                }
            }
        }
    }
};

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use(express.json());

// Проверка работы сервера
app.get('/', (req, res) => {
    res.send('Сервер преобразования чисел в слова работает!');
});

// Преобразование числа в слова
app.post('/convert', (req, res) => {
    try {
        const { number } = req.body;

        if (number === undefined || number === null || number === '') {
            return res.status(400).json({
                error: 'Необходимо передать число в параметре number'
            });
        }

        if (typeof number !== 'string') {
            return res.status(400).json({
                error: 'Число должно быть передано в виде строки'
            });
        }

        const words = numberToWords(number);

        return res.status(200).json({
            number: number,
            words: words
        });

    } catch (error) {
        return res.status(400).json({
            error: error.message
        });
    }
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`Сервер запущен: http://localhost:${PORT}`);
});
