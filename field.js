'use strict';
const peaks={"lamp":[0.7455,0.8568,0.7419,0.6642,0.5973,0.5478,0.4963,0.4041,0.3651,0.3388,0.552,0.5862,0.539,0.7287,0.9045,0.8119,0.6612,0.5706,0.5656,0.7101,0.8147,0.7019,0.5762,0.3663,0.4628,0.5149,0.6242,0.6183,0.6315,1.0,0.8908,0.7885,0.6377,0.5955,0.6003,0.5646,0.5928,0.8248,0.7108,0.6473,0.5506,0.5054,0.5107,0.4999,0.5835,0.8219,0.7524,0.6189,0.5572,0.6776,0.6104,0.5886,0.8682,0.9278,0.8036,0.6715,0.6022,0.533,0.5993,0.6199,0.4692,0.5446,0.8243,0.7297,0.6521,0.5295,0.4979,0.5478,0.533,0.547,0.8483,0.7981,0.7192,0.5956,0.5541,0.5047,0.5027,0.5276,0.8052,0.7967,0.6925,0.5593,0.6202,0.6953,0.6307,0.3561,0.7748,0.7857,0.6772,0.5834,0.8236,0.8178,0.7221,0.586,0.3519,0.65,0.6795,0.6763,0.609,0.5213,0.4876,0.4321,0.4182,0.3701,0.2794,0.2933,0.5003,0.4625,0.3983,0.2785,0.1615,0.0596,0.041,0.0282,0.0227,0.016,0.0131,0.01,0.01,0.01],"sunward":[0.8619,0.7836,0.9018,0.7113,0.8629,0.8527,0.8384,0.9207,0.7736,0.8631,0.8402,0.8627,0.8878,0.8587,0.885,0.7617,0.8569,0.8818,0.8631,0.9104,0.8387,0.9196,0.9009,0.9159,0.8988,0.8536,0.929,0.8608,0.9921,0.8764,0.9065,0.923,0.729,0.7462,0.5045,0.6682,0.7737,0.7732,0.7584,0.9097,0.9121,0.9342,0.8473,0.9416,0.8506,0.9421,0.9388,0.8909,0.9412,0.8656,0.9532,0.9376,0.9831,0.9541,0.9066,0.9664,0.9168,0.9732,0.9262,0.923,0.9794,0.8842,0.9616,0.8975,0.9305,0.9636,0.8874,0.9624,0.9189,0.9557,0.987,0.8452,0.927,0.8892,0.9548,0.9598,0.9112,0.9587,0.8651,0.9704,0.9323,0.9312,0.9311,0.869,0.9393,0.9478,0.9823,0.9448,0.888,0.9435,0.8788,0.9326,0.8293,0.7613,0.748,0.7945,0.7986,0.9079,1.0,0.8976,0.885,0.908,0.8767,0.8521,0.6623,0.5711,0.3902,0.2445,0.1712,0.1154,0.0863,0.0634,0.0482,0.0377,0.0253,0.0191,0.0119,0.01,0.01,0.01],"window":[0.5837,0.6409,0.688,0.844,0.9215,0.8352,0.8071,0.7059,0.6942,0.7984,0.7522,0.728,0.6518,0.7044,0.5913,0.7235,0.6533,0.7857,0.7137,0.8454,0.7069,0.6304,0.7168,0.5638,0.5375,0.5562,0.5938,0.7268,0.8262,0.8845,1.0,0.8529,0.8235,0.8495,0.709,0.8541,0.619,0.5948,0.6176,0.7596,0.8517,0.8507,0.8948,0.8484,0.868,0.8775,0.8313,0.9839,0.7134,0.9875,0.7796,0.7611,0.83,0.8587,0.9787,0.9614,0.9484,0.8759,0.8682,0.9566,0.7346,0.8581,0.7326,0.6028,0.5916,0.7194,0.8303,0.987,0.8578,0.8713,0.8591,0.8597,0.6864,0.6601,0.6167,0.518,0.5754,0.7103,0.6888,0.6841,0.8016,0.8703,0.8278,0.7691,0.6972,0.7085,0.6617,0.6775,0.6718,0.5419,0.6758,0.6381,0.6842,0.7736,0.7025,0.6542,0.5677,0.5923,0.4954,0.5134,0.3821,0.2855,0.2603,0.2331,0.2161,0.2022,0.1564,0.0721,0.0567,0.0389,0.0276,0.0191,0.0142,0.0112,0.01,0.01,0.01,0.01,0.01,0.01],"flint":[0.8241,0.7469,0.7254,0.7111,0.7691,0.7802,0.7282,0.782,0.7217,0.7121,0.7256,0.7259,0.591,0.812,0.7598,0.7857,0.7813,0.7476,0.6652,0.7554,0.756,0.7375,0.7205,0.6797,0.6978,0.7923,0.9547,0.8572,0.8468,0.8708,0.8203,0.8691,0.8601,0.9223,0.9173,0.874,0.7015,0.8384,0.8646,0.8773,0.7856,0.865,0.9023,0.946,0.699,0.9268,0.8476,0.7769,0.8942,0.8871,0.8912,0.9173,0.9008,0.9009,0.8808,0.8634,0.8972,0.8828,0.8363,0.9449,0.8801,0.9208,0.7783,0.6574,0.9156,0.8826,0.7991,0.8795,0.8564,0.9199,0.9052,0.8589,0.6853,0.8558,0.8847,0.8205,0.8543,0.9421,0.8255,0.9048,0.8777,0.6291,0.8956,0.8769,0.8506,0.8683,0.9073,0.6937,0.8919,0.8877,1.0,0.8654,0.8334,0.9,0.8556,0.9292,0.8435,0.838,0.9429,0.8142,0.6306,0.9957,0.8895,0.8519,0.8271,0.7968,0.7884,0.735,0.6446,0.3059,0.1768,0.1423,0.115,0.0933,0.0623,0.0416,0.026,0.0161,0.01,0.01],"door":[0.2128,0.2827,0.359,0.4391,0.5109,0.4608,0.5434,0.4833,0.5523,0.5672,0.6253,0.5397,0.5743,0.5527,0.6532,0.6044,0.7291,0.6844,0.8396,0.672,0.666,0.606,0.6692,0.6673,0.7581,0.7214,0.7942,0.7145,0.6012,0.7531,0.7543,0.7461,0.9143,0.8423,0.8459,0.9232,0.7638,0.8055,0.9022,0.8886,0.9092,1.0,0.8554,0.7368,0.6584,0.7158,0.6023,0.5106,0.579,0.6183,0.5808,0.6072,0.553,0.5497,0.659,0.7404,0.6601,0.615,0.568,0.6422,0.5452,0.4992,0.473,0.4991,0.4616,0.4388,0.4492,0.4426,0.4263,0.431,0.5375,0.6048,0.6489,0.7119,0.8407,0.8012,0.8706,0.7961,0.7545,0.7581,0.7023,0.7973,0.8277,0.8375,0.8509,0.7811,0.7702,0.7582,0.715,0.6734,0.7008,0.755,0.6706,0.6773,0.7659,0.7023,0.727,0.581,0.6407,0.6451,0.6017,0.6199,0.5637,0.5206,0.4484,0.3831,0.2764,0.2078,0.1902,0.168,0.1454,0.117,0.0956,0.0827,0.0741,0.0619,0.0524,0.0479,0.043,0.0251],"faultline":[0.9139,0.8121,0.9048,0.6723,0.9253,0.8047,0.8709,0.9067,0.9235,0.7555,0.8999,0.8511,0.7527,0.9462,0.7961,0.8686,0.8053,0.8591,0.8763,0.9465,0.8222,0.8595,0.8418,0.8743,0.9192,0.7252,0.8656,0.95,0.8941,0.9136,0.8015,0.9094,0.8673,0.9336,0.9208,0.8949,0.8878,0.9234,0.8375,0.8191,0.8011,0.8636,0.7518,0.6707,0.7582,0.6793,0.7838,0.7362,0.3863,0.6133,0.7188,0.757,0.6433,0.6391,0.6426,0.5316,0.6014,0.6683,0.5752,0.9299,0.8946,0.8888,0.9606,0.8447,0.9452,0.9046,1.0,0.9555,0.9107,0.8933,0.8626,0.8316,0.9236,0.8692,0.7056,0.9017,0.8337,0.9375,0.9889,0.8582,0.9115,0.8553,0.9201,0.832,0.9045,0.8933,0.9127,0.9114,0.9319,0.9144,0.9398,0.9086,0.9216,0.893,0.8854,0.9545,0.8564,0.7206,0.9387,0.9525,0.992,0.9524,0.6597,0.2209,0.153,0.112,0.0761,0.0559,0.0378,0.0275,0.0185,0.0138,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01],"ascent":[0.6089,0.5663,0.5194,0.5141,0.4569,0.391,0.5023,0.5621,0.5155,0.5037,0.4953,0.4972,0.7081,0.5419,0.47,0.4676,0.4872,0.4967,0.5501,0.5231,0.429,0.468,0.5055,0.4326,0.7057,0.6121,0.5773,0.6314,0.5311,0.6059,0.6948,0.5685,0.6274,0.5378,0.6563,0.5939,0.7829,0.641,0.5974,0.599,0.5034,0.4788,0.6939,0.5314,0.6196,0.6646,0.7196,0.7464,0.7915,0.6756,0.7276,0.7709,0.711,0.7397,0.782,0.7097,0.6742,0.7826,0.7312,0.8788,0.7888,0.7155,0.7924,0.7754,0.7252,0.8507,0.8176,0.7877,0.6751,0.8007,0.7297,1.0,0.7289,0.7409,0.8474,0.6578,0.6513,0.8636,0.6682,0.7107,0.6599,0.7977,0.6177,0.8884,0.6592,0.5801,0.6597,0.6288,0.5562,0.5988,0.48,0.4523,0.4617,0.6285,0.5814,0.8054,0.9177,0.8426,0.7385,0.8058,0.7571,0.691,0.714,0.5572,0.4201,0.3865,0.3291,0.2184,0.1428,0.1118,0.0729,0.0623,0.0567,0.0433,0.0277,0.0224,0.0152,0.01,0.01,0.01],"blades":[0.6912,0.6091,0.6763,0.4666,0.7667,0.6927,0.6953,0.7991,0.6989,0.7008,0.7891,0.7925,0.6991,0.7007,0.7378,0.6853,0.6309,0.7416,0.7634,0.6987,0.7961,0.7286,0.7306,0.7187,0.6215,0.615,0.7211,0.6384,0.7448,0.6992,0.8015,0.6904,0.4589,0.6302,0.5176,0.7027,0.7198,0.1003,0.132,0.6914,0.6751,0.5786,0.4476,0.5928,0.6845,0.7836,0.6905,0.6456,0.6392,0.568,0.6393,0.6963,0.6768,0.7079,0.6814,0.6502,0.6294,0.6885,0.6849,0.5651,0.6046,0.6512,0.564,0.5327,0.6426,0.642,0.5992,0.7995,0.8539,0.8185,0.7804,0.5283,0.7325,0.8601,0.6467,0.7967,0.6007,0.5877,0.6837,0.6936,0.714,0.6904,0.6445,0.5712,0.5886,0.6734,0.7521,0.6308,0.6731,0.7524,0.7533,0.7138,0.6781,0.6557,0.5473,0.5451,0.6245,0.7179,1.0,0.6929,0.6664,0.6898,0.7533,0.5973,0.1765,0.0324,0.0145,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01],"cedar":[0.01,0.01,0.452,0.5978,0.7287,0.732,0.6683,0.608,0.609,0.6248,0.6956,0.7264,0.6967,0.5886,0.5752,0.6666,0.6982,0.7276,0.7188,0.7593,0.662,0.5643,0.603,0.5923,0.7556,0.7525,0.5736,0.7586,0.8952,0.9754,0.9277,0.8087,0.6929,0.7448,0.6822,0.7742,0.7514,0.7018,0.5792,0.8619,1.0,0.9326,0.6698,0.7431,0.7446,0.7373,0.7091,0.6625,0.6241,0.6469,0.6407,0.4986,0.5637,0.6109,0.6489,0.7082,0.7396,0.6452,0.7636,0.6905,0.7795,0.8292,0.7892,0.3757,0.5659,0.6507,0.712,0.7741,0.6933,0.6297,0.7355,0.71,0.6465,0.6295,0.5395,0.2585,0.533,0.7155,0.6958,0.7397,0.7668,0.8336,0.7758,0.6697,0.7479,0.7563,0.7371,0.7518,0.6611,0.3004,0.3581,0.5243,0.6256,0.6643,0.6307,0.5876,0.5349,0.5454,0.6241,0.6681,0.5699,0.3794,0.2294,0.1445,0.0836,0.0576,0.0527,0.0456,0.0297,0.0145,0.0151,0.0133,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01],"lead":[0.9599,0.8497,0.8382,0.8367,0.9408,1.0,0.9073,0.9017,0.8363,0.8383,0.8643,0.8698,0.6673,0.9199,0.8416,0.9375,0.9975,0.914,0.8051,0.8323,0.8437,0.8875,0.8694,0.7079,0.6057,0.7224,0.8362,0.738,0.7497,0.7359,0.6472,0.802,0.7604,0.7556,0.8442,0.8071,0.7789,0.7887,0.7496,0.7972,0.8029,0.7798,0.7965,0.7826,0.6753,0.7502,0.8225,0.875,0.8312,0.8555,0.8704,0.7974,0.8587,0.791,0.8431,0.8952,0.8625,0.9071,0.7631,0.7914,0.8604,0.8506,0.8282,0.7996,0.8305,0.7959,0.812,0.7913,0.8492,0.8376,0.8539,0.843,0.8448,0.7559,0.8163,0.7719,0.7783,0.8009,0.8277,0.8128,0.767,0.6427,0.7646,0.7758,0.7342,0.7926,0.7725,0.3992,0.747,0.8132,0.7915,0.7206,0.7538,0.7455,0.6558,0.8219,0.7379,0.7733,0.8444,0.7335,0.4389,0.7506,0.7698,0.7726,0.7458,0.7097,0.6663,0.6426,0.59,0.2775,0.2118,0.1704,0.1412,0.1154,0.0765,0.0498,0.0314,0.0189,0.01,0.01],"wolverine":[0.843,0.7597,0.793,0.5594,0.8735,0.9195,0.6782,0.8783,0.8368,0.7367,0.8513,0.8235,0.0672,0.9794,0.961,0.831,0.9234,0.7541,0.8217,0.8149,0.791,0.9047,0.6594,0.7546,0.794,0.7866,0.8095,0.782,0.8264,0.864,0.8837,0.7676,0.7655,0.9188,1.0,0.8424,0.8911,0.7386,0.7966,0.8549,0.8956,0.8857,0.6377,0.7521,0.8223,0.7889,0.7908,0.8401,0.5,0.8068,0.8687,0.7195,0.7783,0.7909,0.7622,0.8093,0.8408,0.1132,0.1748,0.8195,0.7765,0.6037,0.9057,0.8259,0.8101,0.8124,0.9373,0.9939,0.9272,0.8981,0.6652,0.54,0.8295,0.7323,0.5543,0.7507,0.6311,0.8004,0.847,0.9193,0.8358,0.6813,0.9473,0.7082,0.8282,0.9071,0.7901,0.9262,0.9819,0.9858,0.7801,0.8896,0.9402,0.8565,0.8156,0.7547,0.7016,0.744,0.7925,0.8709,0.9246,0.8969,0.6552,0.0168,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01],"ice":[0.5033,0.6625,0.7334,0.7827,0.7233,0.7437,0.708,0.6728,0.6837,0.7226,0.741,0.624,0.5286,0.7429,0.7905,0.7885,0.6603,0.6518,0.6135,0.6357,0.6839,0.7069,0.7056,0.5505,0.4372,0.6149,0.7463,0.7157,0.6887,0.7007,0.7313,0.6923,0.6615,0.6751,0.6813,0.4107,0.6256,0.6896,0.8005,0.8666,0.8332,0.8437,0.791,0.7864,0.801,0.7644,0.6662,0.4728,0.5987,0.7657,0.7451,0.7617,0.8102,0.7647,0.7688,0.7139,0.6955,0.6856,0.531,0.5303,0.7377,0.8166,0.7776,0.848,0.8843,0.8289,0.8307,0.7504,0.7219,0.7211,0.3923,0.6364,0.816,0.8754,0.8041,0.7148,0.7699,0.773,0.7711,0.7753,0.7398,0.7263,0.3535,0.579,0.7826,0.8902,0.8568,0.9065,0.9089,0.9005,0.9109,0.9074,0.8962,0.8474,0.7525,0.5626,0.7969,0.8986,1.0,0.9511,0.924,0.9634,0.9458,0.9263,0.8937,0.9488,0.878,0.4332,0.2123,0.1273,0.0772,0.0476,0.0292,0.0184,0.0114,0.01,0.01,0.01,0.01,0.01],"shadow":[0.2586,0.3849,0.4965,0.5874,0.6915,0.7101,0.7709,0.7698,0.791,0.8208,0.8158,0.8408,0.9451,0.8664,0.9691,0.832,0.8164,0.9026,0.804,0.8493,0.7902,0.8471,0.8276,0.8633,0.8747,0.8806,0.8957,0.7746,0.8401,0.7554,0.8166,0.7915,0.8159,0.8339,0.7464,0.8682,0.9244,0.7816,0.8273,0.8504,0.7791,0.8373,0.749,0.8709,0.7735,0.7141,0.8787,0.834,0.7398,0.8493,0.9944,0.8518,0.7685,0.9495,0.9217,0.825,0.9331,1.0,0.9004,0.7476,0.8108,0.8819,0.8063,0.7633,0.9185,0.8296,0.7297,0.7624,0.7748,0.6517,0.7605,0.8561,0.8496,0.7113,0.7264,0.7273,0.7689,0.787,0.7663,0.6987,0.6065,0.7277,0.8119,0.8454,0.8096,0.9018,0.8496,0.7672,0.7289,0.7774,0.6834,0.7006,0.6595,0.7492,0.6943,0.5691,0.5397,0.5361,0.4573,0.4586,0.4084,0.342,0.3177,0.2612,0.2211,0.205,0.1827,0.1584,0.1536,0.1435,0.1409,0.1263,0.1152,0.1103,0.0965,0.0852,0.0773,0.0638,0.0475,0.0256],"light":[0.1596,0.2366,0.3056,0.3684,0.435,0.4445,0.5092,0.5786,0.5723,0.5655,0.5274,0.5644,0.5665,0.6126,0.5735,0.5647,0.6454,0.6056,0.6182,0.5539,0.6133,0.613,0.5736,0.6226,0.7033,0.6309,0.6284,0.7106,0.5644,0.5378,0.505,0.5669,0.6629,0.7302,0.7806,0.7544,0.7023,0.716,0.7251,0.7719,0.8067,0.6725,0.68,0.6603,0.7479,0.7949,0.6699,0.6865,0.8121,0.8395,0.7657,0.7764,0.7688,0.8787,0.886,0.6026,0.7239,0.8558,0.7884,0.7816,0.822,0.8341,0.9001,0.9373,0.8772,0.7738,0.7266,0.761,0.8686,0.8681,0.7926,0.7271,0.9529,0.994,0.9601,0.8309,0.8889,0.901,0.7098,0.6485,0.7348,0.8021,0.9049,0.9666,0.8649,0.9357,1.0,0.8474,0.9266,0.9817,0.9834,0.8025,0.7342,0.8739,0.8916,0.7183,0.772,0.7999,0.6787,0.5136,0.4663,0.4058,0.3222,0.3078,0.2478,0.1954,0.1732,0.1637,0.1286,0.1174,0.1023,0.0978,0.0825,0.0798,0.0738,0.0581,0.0508,0.0476,0.0305,0.0158],"home":[0.7637,0.8651,0.7066,0.6405,0.6084,0.5409,0.6709,0.6904,0.7251,0.765,0.6371,0.5939,0.7855,0.7123,0.6702,0.6215,0.6399,0.626,0.6574,0.6507,0.6187,0.5848,0.4711,0.765,0.7589,0.6634,0.7295,0.7296,0.6611,0.7937,0.7238,0.6516,0.6156,0.4996,0.6439,0.758,0.698,0.6499,0.6945,0.6998,0.6228,0.5826,0.5506,0.4945,0.3697,0.5932,0.9816,0.9927,0.5127,0.7671,0.6708,0.9101,0.7679,0.576,0.5946,0.9126,0.8399,0.8161,0.7576,0.7646,0.7894,0.8279,0.7077,0.6714,0.514,0.6386,0.7648,0.8916,0.6614,0.9305,0.8635,0.7998,0.7603,0.7419,0.6738,0.9123,0.8722,0.802,0.782,0.4501,0.742,0.8372,0.8419,0.7746,0.7256,0.8206,0.866,0.8551,0.7424,0.7321,0.6562,0.5019,1.0,0.9144,0.8534,0.7965,0.852,0.9194,0.8719,0.6936,0.716,0.9611,0.9447,0.7847,0.6033,0.708,0.9311,0.9666,0.8375,0.7371,0.7392,0.6236,0.4073,0.3312,0.2941,0.2674,0.1969,0.131,0.0586,0.0144],"drive":[0.8517,0.9407,0.9228,0.9243,0.9246,0.8703,0.9275,0.917,0.9434,0.9647,0.8465,0.6879,0.9271,0.9326,0.947,0.9155,0.9029,0.9012,0.9231,0.9038,0.9089,0.8503,0.7167,0.8477,0.9128,0.904,0.9053,0.9408,0.8936,0.9226,0.8741,0.8839,0.6838,0.5948,0.7256,0.8936,0.9059,0.9065,0.9029,0.8865,0.8799,0.8949,0.8893,0.8421,0.4685,0.6362,0.933,0.9707,0.7886,0.8893,0.8165,0.9476,0.9098,0.7278,0.6398,0.9226,0.8977,0.9262,0.8876,0.927,0.847,0.9513,0.95,0.8991,0.6455,0.692,0.8012,0.9221,0.7875,0.9155,0.9087,0.8989,0.7831,0.8089,0.8312,0.914,0.9313,0.9108,0.9123,0.5271,0.7773,0.9063,0.9338,0.84,0.7539,0.9244,0.8699,0.9395,0.9399,0.9467,0.9007,0.6581,0.9698,1.0,0.9512,0.9802,0.867,0.956,0.9751,0.8536,0.8219,0.9453,0.9498,0.9751,0.7435,0.9073,0.9207,0.9642,0.9603,0.9412,0.9382,0.8364,0.4492,0.3049,0.2638,0.2276,0.1342,0.0823,0.0448,0.0115]};
const lengths={"lamp": 22.6, "sunward": 22.0, "window": 24.0, "flint": 21.4, "door": 22.0, "faultline": 21.0, "ascent": 24.0, "blades": 22.0, "cedar": 24.0, "lead": 21.4, "wolverine": 21.0, "ice": 24.0, "shadow": 14.0, "light": 14.0, "home": 12.0, "drive": 12.0};

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const source=path=>(window.included||{})[path]||path;
const imageURL=name=>source('media/'+name+'.webp');
const soundURL=name=>source('media/'+name+'.m4a');
const make=(tag,label)=>{const el=document.createElement(tag);if(label)el.textContent=label;return el};
const plain=e=>e.button===0&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey;
function menu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',String(open))}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

const details=[
 ['keys','Orb A',19.5,32.8,159],['orbit-rise','C Orb',50,30.5,235],
 ['orbit-ring','Orbit',22.5,45,129],['motion','Modulation',34,73,201],['metal','Orb B',81.3,32.8,155]
];
let shot=0;
const camera=$('.camera');
function firstGesture(){
 if(!window.matchMedia || matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData)return;
 const clip=make('video');
 clip.muted=true;clip.defaultMuted=true;clip.playsInline=true;
 clip.onplaying=()=>clip.classList.add('on');
 clip.onended=()=>{clip.classList.remove('on');setTimeout(()=>clip.remove(),360)};
 clip.src=source('media/first-gesture.mp4');camera.append(clip);
 clip.play().catch(()=>clip.remove());
}
firstGesture();
$$('[data-direction]').forEach(btn=>btn.onclick=()=>{
 shot=(shot+Number(btn.dataset.direction)+details.length)%details.length;
 const [name,label,x,y,size]=details[shot], img=$('#heroShot');
 camera.querySelector('video')?.remove();img.src=imageURL(name);
 for(const [k,v] of Object.entries({ox:x,oy:y,size}))camera.style.setProperty('--'+k,v+'%');
 $('#shotTitle').textContent=label;
});
const views=[
 ['keys','Play','Hold four notes and let both orbs move through the sound.'],
 ['orbit-rise','Perform','Keep the sequence moving beneath the two orbs as you play.'],
 ['orbit-ring','Orbit','Choose the notes, rests and accents for each turn of the sequencer.'],
 ['motion','Modulate','Give each layer its own movement, from a slow drift to a repeating pulse.'],
 ['sound','Sound','Start with a waveform and shape each voice with its own filter.'],
 ['shape','Shape','Set the starting sound, how far the gesture goes and how it returns.'],
 ['scope','Scope','See how the two voices move as they ring out together.']
];
let view=0;
function selectView(i){
 view=i;
 const [src,title,caption]=views[i],picture=$('#inspect img');
 picture.src=imageURL(src);
 picture.alt='Radial Field — '+title+' view';
 $('#detail').textContent=caption;
 $$('.tabs button').forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
}
views.forEach((v,i)=>{const tab=make('button',v[1]);tab.onclick=()=>selectView(i);$('.tabs').append(tab)});
selectView(0);

const viewer=$('#viewer'), frame=$('#media'), foot=$('.viewerFoot'), invite=$('#invite');
const player=new Audio();
player.preload='none';
let current=-1,seekAfterLoad=null,sequence=false;
const studies=[
 ['door','The Door Opens','Ambient','A wooden knock blooms into a halo of metal and air.'],
 ['lamp','Lamp Left On','Neo-soul','A low, mellow electric piano with a glint of glass up high.'],
 ['flint','Flint','Guitar rock','A bent note hangs in the air. At five seconds the amp bites.','lead','guitar'],
 ['faultline','Faultline','Breakbeat','The bass drops out, takes a breath and growls its way back in.','wolverine','bass'],
 ['sunward','Sunward','Progressive trance','Broken chords circle a steady kick. Seven seconds in, the lead opens out in stereo.','blades','lead'],
 ['window','Pale Window','Chamber trio','A cello picks up the piano melody. Listen for the violin slipping in above it.','cedar','cello'],
 ['ascent','Last Ascent','Film score','A thread of glass above the strings holds its pitch as the brass surges underneath.','ice','synth']
];
const rows=[],seqBtn=$('#sequence'),normalNote='Seven performances · Matched listening levels';
function timecode(t){return '0:'+String(Math.floor(t)).padStart(2,'0')}
function paintRow(i,time){
 const row=rows[i], clamped=Math.min(row.length,Math.max(0,time));
 row.range.value=clamped;
 row.time.textContent=timecode(clamped);
 row.bars.forEach((bar,n)=>bar.classList.toggle('lit',n/row.bars.length<clamped/row.length));
}
function updateButtons(){
 rows.forEach((row,i)=>{
  const on=i===current&&!player.paused;
  row.el.classList.toggle('playing',on);
  row.icon.setAttribute('href',on?'#pause':'#play');
  row.play.setAttribute('aria-label',(on?'Pause ':'Play ')+studies[i][1]+(row.solo?' · solo '+studies[i][5]:''));
 });
 const running=sequence&&!player.paused;
 seqBtn.querySelector('span').textContent=running?'Pause all':sequence?'Resume all':'Play all · 2:37';
 seqBtn.querySelector('use').setAttribute('href',running?'#pause':'#play');
}
function setSolo(i,enabled){
 const r=rows[i],[file,name,,,part,instrument]=studies[i];
 if(!part)return;
 r.solo=enabled;
 r.switcher.setAttribute('aria-pressed',String(enabled));
 r.switcher.textContent=enabled?'Full mix':'Solo '+instrument;
 r.switcher.setAttribute('aria-label',r.switcher.textContent+' · '+name);
 r.bars.forEach((bar,n)=>bar.style.height=Math.max(4,peaks[enabled?part:file][n]*99)+'%');
}
function play(i,offset,through=false,reload=false,remainPaused=false){
 stopBlend();sequence=through;
 const r=rows[i],[file,name,,,part,instrument]=studies[i];
 if(current!==i||reload){
   player.pause();
   if(current>=0&&current!==i){paintRow(current,0);setSolo(current,false)}
   current=i;
   seekAfterLoad=offset??0;
   player.preload=remainPaused?'metadata':'none';
   player.src=soundURL(r.solo?part:file);
   paintRow(i,seekAfterLoad);
   if(seekAfterLoad>0)try{player.currentTime=seekAfterLoad}catch(e){}
 }else if(offset!==undefined){
   if(player.readyState)player.currentTime=offset;
   else seekAfterLoad=offset;
 }
 $('#playerNote').textContent=name+' · '+(r.solo?'Solo '+instrument:part?'Studio mix':'Single patch');
 if(!remainPaused)player.play().catch(err=>{if(err.name!=='AbortError')$('#playerNote').textContent='Cannot play this recording here. Try a current browser.'});
 updateButtons();
}
player.onloadedmetadata=()=>{if(seekAfterLoad!==null)player.currentTime=seekAfterLoad;seekAfterLoad=null};
player.onplay=player.onpause=updateButtons;
player.ontimeupdate=()=>{if(current>=0&&seekAfterLoad===null)paintRow(current,player.currentTime)};
player.onended=()=>{
 if(current<0)return;
 const i=current;paintRow(i,0);setSolo(i,false);current=-1;
 if(sequence&&i+1<studies.length){play(i+1,0,true);return}
 sequence=false;$('#playerNote').textContent=normalNote;updateButtons()
};
seqBtn.onclick=()=>{
 if(sequence&&current>=0){if(player.paused)play(current,undefined,true);else player.pause()}
 else{setSolo(0,false);play(0,0,true,true)}
};
studies.forEach(([file,name,genre,description,part,instrument],i)=>{
 const length=lengths[file],el=make('div');el.className='take';
 el.innerHTML='<button class="round"><svg aria-hidden="true"><use href="#play"/></svg></button><div class="info"><span class="micro style"></span><strong></strong><span class="fine"></span></div><div class="track"><div class="wave" aria-hidden="true"></div><input type="range" min="0" max="'+length+'" value="0" step="0.05"></div><div class="time"><b>0:00</b><span> / </span>'+timecode(Math.round(length))+'</div>';
 const find=s=>el.querySelector(s),playBtn=find('button'),range=find('input');
 find('strong').textContent=name;find('.fine').textContent=description;
 find('.style').textContent=genre+' · '+(part?'Studio mix':'Single patch');
 range.setAttribute('aria-label','Seek in '+name+' (seconds)');
 const bars=peaks[file].map(v=>{const b=make('i');b.style.height=Math.max(4,v*99)+'%';find('.wave').append(b);return b});
 playBtn.onclick=()=>current===i&&!player.paused?player.pause():play(i,undefined,current===i&&sequence);
 range.oninput=()=>{const t=Number(range.value);paintRow(i,t);if(current===i){if(player.readyState)player.currentTime=t;else seekAfterLoad=t}};
 range.onchange=()=>play(i,Math.min(length-.02,Number(range.value)),current===i&&sequence,false,current===i&&player.paused);
 const switcher=make('button');switcher.className='switcher';find('.info').append(switcher);
 $('#takes').append(el);
 rows.push({el,play:playBtn,icon:find('use'),range,time:find('b'),bars,length,switcher,solo:false});
 if(part){
  setSolo(i,false);
  switcher.onclick=()=>{
   const at=current===i?(seekAfterLoad??player.currentTime):0;
   setSolo(i,!rows[i].solo);
   play(i,at,sequence&&current===i,true,current===i&&player.paused)
  };
 }else{
  switcher.textContent='Try this patch';switcher.dataset.keys=file;
  switcher.setAttribute('aria-label','Play the keys · '+name);
 }
 if(part==='wolverine'||part==='blades'){
   const tryBtn=make('button',part==='wolverine'?'Play Wolverine':'Play Blades');
   tryBtn.dataset.keys=part;tryBtn.className='tryPatch';
   tryBtn.setAttribute('aria-label','Play '+(part==='wolverine'?'Wolverine bass':'Blades lead'));
   find('.info').append(tryBtn)
 }
});
updateButtons();
const pairs=[
 {files:['shadow','light'],start:'Home',end:'Bloom',caption:$('#gestureCaption').textContent,note:$('#gestureNote').textContent},
 {files:['home','drive'],start:'Clean',end:'Drive',caption:'Hold the centre to push a clean guitar phrase into overdrive. Let go to hear the pick against the strings again.',note:'The slider blends two studio takes of the same Radial Field guitar part, with different amounts of drive.'}
];
let pair=0;
$$('[data-pair]').forEach((btn,i)=>btn.onclick=()=>{
 stopBlend();pair=i;buffers=null;
 $$('[data-pair]').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 const p=pairs[i];
 $('#gestureCaption').textContent=p.caption;$('#gestureNote').textContent=p.note;
 $('.mix span:first-child').textContent=p.start;$('.mix span:last-child').textContent=p.end;
 blend.setAttribute('aria-label','Blend '+p.start+' and '+p.end+' recordings');
 orb.setAttribute('aria-label','Tap to preview '+p.end+' or hold to control it.');
});

// iOS can classify synthesised audio as ambient while ordinary media plays.
// Ask for music playback only on a sound gesture. Never change device volume.
const appleTouch=/iPad|iPhone|iPod/.test(navigator.userAgent)||
 (navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform||navigator.userAgent));
let recordedOnly=false,clip=null,clipFrame,pressDelay,awaitTap=false;
const recordedKeys=new Set();
function musicSession(){
 try{
  const s=navigator.audioSession;
  if(s&&s.type!=='playback')s.type='playback';
 }catch{} // Older WebKit or restricted frames may not expose the API.
}
function wakeAudio(){
 musicSession();
 if(!ctx||ctx.state==='closed'){
  ctx=new (window.AudioContext||window.webkitAudioContext)();
  keyOutput=null;
 }
 if(ctx.state==='running')return Promise.resolve();
 return ctx.resume();
}
function bounded(work,ms){
 return new Promise((ok,fail)=>{
  const timeout=setTimeout(()=>fail(new Error('Audio timed out')),ms);
  Promise.resolve(work).then(value=>{clearTimeout(timeout);ok(value)},error=>{clearTimeout(timeout);fail(error)});
 })
}
async function readyAudio(){
 await bounded(wakeAudio(),3500);
 if(ctx.state&&ctx.state!=='running')throw Error('Audio interrupted')
}
function retryGesture(){
 if(ctx&&ctx.state!=='running'){
  try{wakeAudio().catch(()=>{})}catch{}
 }
}
function stopRecording(){
 if(!clip)return;
 const old=clip;clip=null;
 if(clipFrame!==undefined)cancelAnimationFrame(clipFrame);
 clipFrame=undefined;
 old.onplaying=old.onended=old.onerror=old.onpause=null;
 old.pause();old.removeAttribute('src');old.load()
}
// Use an actual HTML media element, just like the listening room. The visual
// feedback follows media time so buffering or interruptions cannot run ahead.
function recording(name,paint,end){
 stopRecording();musicSession();
 const el=new Audio();clip=el;el.playsInline=true;
 function finish(failed){
  if(el!==clip)return;
  stopRecording();end(failed)
 }
 function tick(){
  if(clip!==el||el.paused)return;
  paint(el.currentTime);
  clipFrame=requestAnimationFrame(tick)
 }
 el.onended=()=>finish(false);
 el.onpause=()=>finish(false);
 el.onerror=()=>finish(true);
 el.onplaying=()=>{
  if(clipFrame!==undefined)cancelAnimationFrame(clipFrame);
  tick()
 };
 el.src=soundURL(name);
 el.play().catch(()=>finish(true))
}
function recordedOrb(){
 player.pause();stopBlend();
 holding=true;stopButton.hidden=false;
 hint.textContent='Opening the sound…';displayMix(0);
 recording(pair?'orb-drive':'orb-bloom',t=>{
  const amount=(1-Math.exp(-(Math.min(t,2.4)+.03)/.29))*Math.exp(-Math.max(t-2.4,0)/.15);
  const title=t<2.4?pairs[pair].end:'Returning to '+pairs[pair].start;
  if(hint.textContent!==title)hint.textContent=title;
  displayMix(amount)
 },failed=>{
  stopBlend();
  if(failed)hint.textContent='Couldn’t play. Tap to retry.'
 })
}
function recordedExample(){
 const m=maps[chosen];
 demoPlaying=true;
 demo.querySelector('span').textContent='Stop';
 demo.querySelector('use').setAttribute('href','#pause');
 demo.setAttribute('aria-label','Stop example');
 recording('hear-'+chosen,t=>{
  let changed=false;
  for(const [i,delay] of m.example){
   const on=t>=delay&&t<delay+4.96;
   if(on!==recordedKeys.has(i)){if(on)recordedKeys.add(i);else recordedKeys.delete(i);changed=true}
  }
  if(changed)updateLit()
 },failed=>{
  stopExample();
  if(failed)tip.textContent='Couldn’t play the example. Tap Hear it to retry.'
 })
}

// Two aligned engine takes. Start both sources on a single audio clock.
const orb=$('#hold'), blend=$('#blend'), hint=$('#hint'), stopButton=$('#mixStop');
let ctx,buffers,session=0,mixer=null,holding=false,autoStop,starting=false;
let pressedAt=0,tapped=false,activePointer=null;
const prompt='Tap or hold for sound';
if(appleTouch){
 const tips=['Tap for a recording. Hold the centre to open the chord and let go to draw it back in.',
 'Tap for a recording. Hold the centre to push the guitar into overdrive. Let go to hear it clean again.'];
 pairs.forEach((p,i)=>p.caption=tips[i]);$('#gestureCaption').textContent=tips[0]
}
function displayMix(v){
 blend.value=Math.round(v*100);
 $('.experiment').style.setProperty('--x',v);
 orb.setAttribute('aria-pressed',String(holding));
}
function move(v,seconds=.045){
 displayMix(v);
 if(!mixer)return;
 const t=ctx.currentTime;
 mixer.inputs.forEach(({gain},j)=>{
   const a=gain.gain;
   a.cancelScheduledValues(t);
   a.setTargetAtTime(j?v:1-v,t,seconds);
 });
}
function stopBlend(){
 ++session;clearTimeout(autoStop);clearTimeout(pressDelay);pressDelay=null;awaitTap=false;
 if(clip&&!demoPlaying)stopRecording();
 holding=false;starting=false;tapped=false;activePointer=null;
 if(mixer){
   const t=ctx.currentTime;
   mixer.volume.gain.setTargetAtTime(0,t,.035);
   mixer.inputs.forEach(({node})=>{node.onended=null;node.stop(t+.22)});
   mixer=null;
 }
 stopButton.hidden=true;hint.textContent=prompt;displayMix(0);
}
function release(){
 if(!holding)return;
 clearTimeout(autoStop);holding=false;tapped=false;move(0,.15);
 hint.textContent='Returning to '+pairs[pair].start;
 autoStop=setTimeout(stopBlend,1550);
}
function previewTap(){
 if(!holding)return;
 tapped=true;
 retryGesture();
 if(!mixer)return;
 clearTimeout(autoStop);autoStop=setTimeout(release,2400);
}
async function begin(v){
 player.pause(); clearTimeout(autoStop);
 if(clip&&!demoPlaying)stopRecording();
 if(mixer&&ctx?.state==='closed'){mixer=null;starting=false}
 if(mixer||starting)retryGesture();
 displayMix(v);
 if(mixer){move(v,holding ? 0.23:.045);hint.textContent=holding?pairs[pair].end:'Move between the sounds';return}
 if(starting)return;
 starting=true;const token=++session;stopButton.hidden=false;
 hint.textContent='Opening the sound…';
 try{
  await readyAudio();
  if(token!==session)return;
  buffers??=Promise.all(pairs[pair].files.map(async name=>{
   const r=await fetch(soundURL(name)); if(!r.ok)throw Error('audio');
   return ctx.decodeAudioData(await r.arrayBuffer());
  }));
  const audio=await bounded(buffers,14000);
  if(token!==session)return;
  const volume=ctx.createGain(),now=ctx.currentTime+.03;
  volume.connect(ctx.destination);
  mixer={volume,inputs:audio.map((buffer,j)=>{
   const node=ctx.createBufferSource(),gain=ctx.createGain();
   gain.gain.value=j?0:1;node.buffer=buffer;node.connect(gain);gain.connect(volume);node.start(now);
   return {node,gain};
  })};
  starting=false;
  mixer.inputs[0].node.onended=()=>{if(token===session){mixer=null;stopBlend()}};
  hint.textContent=holding?pairs[pair].end:'Move between the sounds';
  move(Number(blend.value)/100,holding ? 0.29:.04);
  if(tapped)previewTap();
 }catch(e){
  if(token!==session)return;
  buffers=null;
  stopBlend();recordedOnly=true;hint.textContent='Tap to hear the recording';
 }
}
function press(){tapped=false;pressedAt=performance.now();holding=true;begin(1)}
// On Apple touch devices distinguish a tap (media) from a sustained
// interactive press. Only one route may sound for any single gesture.
orb.onpointerdown=e=>{
 if(e.button!==0||!e.isPrimary)return;
 if(clip||pressDelay)stopBlend();
 activePointer=e.pointerId;orb.setPointerCapture(e.pointerId);
 if(appleTouch||recordedOnly){
  player.pause();awaitTap=false;
  try{wakeAudio().catch(()=>{})}catch{}
  pressDelay=setTimeout(()=>{
   pressDelay=null;
   if(activePointer===e.pointerId)press()
  },235)
 }else press()
};
orb.onpointerup=e=>{
 if(e.pointerId!==activePointer)return;
 activePointer=null;
 if(pressDelay!==null&&pressDelay!==undefined){
  clearTimeout(pressDelay);pressDelay=null;awaitTap=true;return
 }
 retryGesture();
 if(performance.now()-pressedAt<265||starting)previewTap();else release()
};
orb.onpointercancel=orb.onlostpointercapture=e=>{
 if(e.pointerId===activePointer){activePointer=null;stopBlend()}
};
orb.addEventListener('touchend',()=>{if(awaitTap)recordedOrb();else retryGesture()},{passive:true});
orb.oncontextmenu=e=>e.preventDefault();
orb.onkeydown=e=>{if(e.code==='Space'||e.code==='Enter'){e.preventDefault();if(!e.repeat)press()}};
orb.onkeyup=e=>{if(e.code==='Space'||e.code==='Enter'){e.preventDefault();if(starting)previewTap();else release()}};
orb.onclick=e=>{
 if(awaitTap||(!e.detail&&!holding&&(appleTouch||recordedOnly))){recordedOrb();return}
 if(!e.detail&&!holding){press();previewTap()}
};
orb.onblur=()=>{if(holding&&!tapped&&!clip)release()};
window.addEventListener('blur',stopBlend);
blend.addEventListener('touchend',retryGesture,{passive:true});
blend.oninput=()=>{holding=false;tapped=false;activePointer=null;begin(Number(blend.value)/100)};
stopButton.onclick=stopBlend;
function quiet(){player.pause();stopBlend();quietKeys()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)quiet()});

// Nothing contacts YouTube until the viewer explicitly chooses a concert link.
function clearMedia(){
 const movie=frame.querySelector('video');if(movie){movie.pause();movie.removeAttribute('src');movie.load()}
 frame.replaceChildren();foot.replaceChildren();
}
function show(title,item,caption){
 quiet();clearMedia();
 $('#viewerTitle').textContent=title;
 frame.append(item);foot.append(make('span',caption));
 if(!viewer.open)viewer.showModal();
 viewer.scrollTop=0;frame.scrollTo(0,0);
}
viewer.onclose=clearMedia;
$$('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d){const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()}};
});
function viewShot(){
 const [img,title,desc]=views[view], shot=make('img');
 shot.alt=title+' — '+desc;shot.src=imageURL(img);
 const zoom=make('button','Zoom in +'),next=make('button','Next view');
 const toggle=()=>{zoom.textContent=shot.classList.toggle('large')?'Zoom out −':'Zoom in +'};
 shot.onclick=zoom.onclick=toggle;
 next.onclick=()=>{selectView((view+1)%views.length);viewShot()};
 show('Radial Field · '+title,shot,'');foot.replaceChildren(zoom,next);
}
$('#inspect').onclick=viewShot;
const films=[
 ['The Door Opens','door','One patch · Bloom Rise gesture'],
 ['Lamp Left On','lamp','One patch · Glass Halo gesture'],
 ['Radial Field','teaser','Two solo patches and three studio mixes · Development build']
];
function film(i){
 const [title,path,note]=films[i], video=make('video'), next=make('button',i===0?'Watch Lamp Left On':'Watch The Door Opens');
 video.controls=true;video.playsInline=true;video.src=source('media/'+path+'.mp4');
 video.setAttribute('aria-label',title+' — instrumental performance');
 if(i===2)video.style.aspectRatio='16/9';
 show(title,video,note);
 next.onclick=()=>film(i===0?1:0);foot.append(next);
 video.play().catch(()=>{});
}
$$('[data-film]').forEach(link=>link.onclick=e=>{if(plain(e)){e.preventDefault();film(Number(link.dataset.film))}});
$$('[data-start]').forEach(link=>{
 link.target='_blank';link.rel='noopener';
 link.onclick=e=>{
  if(!plain(e)||!['https:','http:'].includes(location.protocol))return;
  e.preventDefault();
  const iframe=make('iframe'),start=Number(link.dataset.start);
  iframe.title='Winter Gala by Quiet Confluence';
  iframe.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';iframe.allowFullscreen=true;
  iframe.referrerPolicy='strict-origin-when-cross-origin';
  iframe.src='https://www.youtube-nocookie.com/embed/SZnZOH9KpzE?autoplay=1&playsinline=1&rel=0&start='+start;
  show('Winter Gala',iframe,'Quiet Confluence · Orchestral Showcase № 1');
  const external=make('a','Watch on YouTube');external.href=link.href;external.target='_blank';external.rel='noopener';foot.append(external);
 };
});

// No server-side form. Details stay local until the visitor sends their own email.
const interest=$('#interest'),address='hello@coughlaninstruments.com',sendInfo=$('#sendInfo');
function prepare(){
 const test=interest.value==='try';
 $('#setup').hidden=!test;
 $('#inviteTitle').textContent=test?'A private audition':'First release';
 $('#expect').textContent=test?'Tell us as much as you like. We’ll be in touch if your setup fits the next test.':'Ask us for an email when Radial Field is available to buy. There’s no pre-order or payment.';
 sendInfo.textContent='Review and send in your email app. No details are submitted here.';
}
interest.onchange=prepare;
$$('[data-invite],[data-release]').forEach(a=>a.onclick=e=>{
 if(!plain(e))return;
 e.preventDefault();quiet();menu(false);
 interest.value=a.hasAttribute('data-release')?'buy':'try';
 prepare();invite.showModal();
});
function draft(){
 const test=interest.value==='try';
 let subject=test?'Radial Field — private audition':'Radial Field — first release';
 let body='Hello Coughlan Electronic Instruments,\n\n';
 if(test){
  body+='I’d like to try Radial Field on my Mac and share my feedback.';
  if($('#mac').value.trim())body+='\n\nMy setup\n'+$('#mac').value.trim();
  if($('#idea').value.trim())body+='\n\nWhat I’d like to play\n'+$('#idea').value.trim();
 }else body+='Please let me know when Radial Field is available to buy.';
 body+='\n\nThank you,\n';
 return {subject,body};
}
$('#request').onsubmit=e=>{
 e.preventDefault();const {subject,body}=draft();
 sendInfo.textContent='Send the draft in your email app. If nothing opens, use Copy draft below.';
 location.href='mailto:'+address+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
};
$('#copy').onclick=async()=>{
 const {subject,body}=draft(); const text=subject+'\n\n'+body;
 try{await navigator.clipboard.writeText(text);sendInfo.textContent='Draft copied. Paste it into a message to '+address+'.'}
 catch(e){const area=make('textarea');area.value=text;area.readOnly=true;area.setAttribute('aria-label','Copy this draft');sendInfo.replaceChildren(area);area.select()}
};


// Each bank contains 25 separate recordings. Slot n is always played at the recorded pitch.
const keyDialog=$('#keys'),keyboard=$('.keyboard'),tip=$('#keyTip'),demo=$('#previewNote');
const labels=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
const maps={
 lamp:{start:48,title:'Lamp Left On',octave:0,tip:'Roll F, A and C together. Let the high notes ring.',example:[[5,0,.7],[9,.092,.7],[12,.185,.65],[16,.267,.53],[19,.402,.62]]},
 door:{start:48,title:'The Door Opens',octave:0,tip:'Hold D. Add A as the sound starts to swell.',example:[[2,0,.8],[9,1.56,.55]]},
 wolverine:{start:29,title:'Wolverine',octave:1,tip:'Hold F2 for three seconds. Listen to the vowel change.',example:[[12,0,.79]]},
 blades:{start:60,title:'Blades',octave:0,tip:'Hold A4. Listen for the upper harmonics as the lead opens out.',example:[[9,0,1.034]]}
};
const narrow=window.matchMedia?.('(max-width: 700px)')||{matches:false};
let generation=0,loadedMap,chosen,keyBuffer,octave=0,letters='',demoPlaying=false,demoEnd;
const voices=new Map(),notes=[],fingers=new Map(),demoEvents=[];
const pitch=n=>labels[n%12]+(Math.floor(n/12)-1);
function updateLit(){
 const lit=new Set(recordedKeys);
 for(const v of voices.values())if(v.lit)lit.add(v.i);
 for(let i=0;i<notes.length;i++)notes[i].classList.toggle('lit',lit.has(i));
 for(const b of $$('[data-octave]')){
  const lo=Number(b.dataset.octave)*12;
  b.classList.toggle('sounding',[...lit].some(i=>i>=lo&&i<=lo+12))
 }
}
function lift(id){
 const v=voices.get(id);if(!v)return;
 voices.delete(id);
 v.gain.gain.setTargetAtTime(0,ctx.currentTime,.065);
 v.node.stop(ctx.currentTime+.38);
 updateLit()
}
function stopExample(){
 if(demoPlaying&&clip)stopRecording();
 if(recordedKeys.size){recordedKeys.clear();updateLit()}
 clearTimeout(demoEnd);demoEvents.splice(0).forEach(clearTimeout);
 demoPlaying=false;
 for(const [id,v] of voices)if(v.example)lift(id);
 demo.querySelector('span').textContent='Hear it';
 demo.querySelector('use').setAttribute('href','#play');
 demo.setAttribute('aria-label','Hear the '+(maps[chosen]?.title||'patch')+' example')
}
function quietKeys(){
 fingers.clear();stopExample();
 for(const id of [...voices.keys()])lift(id)
}
let keyOutput;
function keyBus(){
 if(keyOutput)return keyOutput;
 if(typeof ctx.createDynamicsCompressor!=='function')return ctx.destination;
 keyOutput=ctx.createDynamicsCompressor();
 for(const [k,v] of Object.entries({threshold:-5,knee:4,ratio:15,attack:.002,release:.14}))keyOutput[k].value=v;
 keyOutput.connect(ctx.destination);
 return keyOutput
}
function strike(i,id,when,level=1){
 const example=when!==undefined;
 if(!keyDialog.open||chosen!==loadedMap||!keyBuffer||voices.has(id)||notes[i]?.disabled)return;
 if(!example&&demoPlaying)stopExample();
 retryGesture();
 if(voices.size>=8)lift(voices.keys().next().value);
 const node=ctx.createBufferSource(),gain=ctx.createGain(),v={node,gain,i,lit:!example,example};
 voices.set(id,v);node.buffer=keyBuffer;node.connect(gain);gain.connect(keyBus());
 gain.gain.value=(chosen==='wolverine' ? .64 : .52)*level;
 node.onended=()=>{
  if(voices.get(id)===v)voices.delete(id);
  node.disconnect?.();gain.disconnect?.();updateLit();
 };
 if(example){
  const show=()=>{if(voices.get(id)===v){v.lit=true;updateLit()}};
  demoEvents.push(setTimeout(show,Math.max(0,when-ctx.currentTime)*1000));
 }else updateLit();
 node.start(when??0,i*5+.021,4.96);
}
demo.onclick=()=>{
 if(demoPlaying){stopExample();return}
 if(demo.disabled)return;
 quietKeys();
 if(appleTouch||!keyBuffer||chosen!==loadedMap||!ctx||(ctx.state&&ctx.state!=='running')){
  retryGesture();recordedExample();return
 }
 retryGesture();
 demoPlaying=true;
 const now=ctx.currentTime+.045;
 demo.querySelector('span').textContent='Stop';
 demo.querySelector('use').setAttribute('href','#pause');
 demo.setAttribute('aria-label','Stop example');
 const events=maps[chosen].example;
 for(const [i,t,g] of events)strike(i,Symbol(),now+t,g);
 demoEnd=setTimeout(stopExample,({wolverine:4040,blades:4080,lamp:5310,door:6580})[chosen])
};
function showRange(){
 if(!chosen)return;
 const m=maps[chosen],compact=narrow.matches;
 const low=compact?octave*12:0,high=low+(compact?12:24);
 const whites=compact?8:15;
 keyboard.setAttribute('aria-label',m.title+' · '+pitch(m.start+low)+' to '+pitch(m.start+high));
 $('#howKeys').textContent=compact?'Tap or slide across the keys. Use Lower and Upper to change octave.':'Press or slide across the keys, or type the letters shown.';
 if(appleTouch)$('#howKeys').textContent+=' Tap Hear it for a recording.';
 $$('[data-octave]').forEach((b,j)=>{
  b.setAttribute('aria-pressed',String(j===octave));
  b.textContent=(j?'Upper':'Lower')+' · '+pitch(m.start+12*j)+'–'+pitch(m.start+12*j+12);
 });
 let count=0;
 notes.forEach((key,i)=>{
  const p=pitch(m.start+i),black=p.includes('♯');
  key.className=black?'black':'white';
  key.setAttribute('aria-label',p+' · '+letters[i]);key.title=p;
  key.hidden=i<low||i>high;
  key.classList.toggle('anchor',m.example.some(ev=>ev[0]===i));
  key.querySelector('span').textContent=compact?labels[(m.start+i)%12]:letters[i];
  key.querySelector('small').textContent=compact?'':p;
  if(key.hidden)return;
  if(black)key.style.left=(100*count/whites)+'%';
  else{key.style.left='';count++}
 });
 updateLit()
}
for(let i=0;i<25;i++){
 const key=make('button');key.disabled=true;
 key.append(make('small'),make('span'));
 key.onpointerdown=e=>{
  if(e.button!==0||key.disabled)return;
  e.preventDefault();key.setPointerCapture(e.pointerId);
  fingers.set(e.pointerId,i);strike(i,'p'+e.pointerId)
 };
 key.onpointermove=e=>{
  if(!fingers.has(e.pointerId))return;
  const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('.keyboard button');
  const next=notes.indexOf(target);
  if(next===fingers.get(e.pointerId))return;
  lift('p'+e.pointerId);fingers.set(e.pointerId,next);
  if(next>=0)strike(next,'p'+e.pointerId)
 };
 key.onpointerup=key.onpointercancel=key.onlostpointercapture=e=>{fingers.delete(e.pointerId);lift('p'+e.pointerId)};
 key.oncontextmenu=e=>e.preventDefault();
 key.onclick=e=>{if(e.detail===0){const id=Symbol();strike(i,id);setTimeout(()=>lift(id),1600)}};
 keyboard.append(key);notes.push(key)
}
$$('[data-octave]').forEach((b,i)=>b.onclick=()=>{quietKeys();octave=i;showRange()});
narrow.addEventListener?.('change',()=>{if(keyDialog.open){quietKeys();showRange()}});
function keyIndex(e){return letters.indexOf(e.key.toUpperCase())}
window.addEventListener('keydown',e=>{
 if(!keyDialog.open||e.altKey||e.ctrlKey||e.metaKey||e.key.length!==1)return;
 const i=keyIndex(e);if(i<0)return;
 e.preventDefault();if(!e.repeat)strike(i,'k'+i)
});
window.addEventListener('keyup',e=>{if(e.key.length===1)lift('k'+keyIndex(e))});
keyboard.addEventListener('touchend',retryGesture,{passive:true});
window.addEventListener('blur',quietKeys);
let request;
async function chooseMap(name){
 const token=++generation;
 request?.abort();request=new AbortController();
 const signal=request.signal;
 quietKeys();chosen=name;octave=maps[name].octave;
 letters=maps[name].start%12===5?'ZSXDCFVBHNJMQ2W3E4RT6Y7UI':'ZSXDCVGBHNJMQ2W3ER5T6Y7UI';
 showRange();stopExample();
 $$('[data-map]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.map===name)));
 notes.forEach(k=>k.disabled=true);demo.disabled=!appleTouch;tip.textContent='Preparing the keys…';
 try{
  await readyAudio();
  if(token!==generation)return;
  if(loadedMap!==name){
   loadedMap=null;keyBuffer=null;
   const response=await bounded(fetch(soundURL(name+'-map'),{signal}),15000);
   if(!response.ok)throw Error('map');
   const bytes=await bounded(response.arrayBuffer(),20000);
   if(token!==generation)return;
   const buffer=await bounded(ctx.decodeAudioData(bytes),12000);
   if(token!==generation)return;
   loadedMap=name;keyBuffer=buffer;
  }
  notes.forEach(k=>k.disabled=false);demo.disabled=false;
  tip.textContent=maps[name].tip;
 }catch(err){
  if(token===generation){
   request.abort();keyBuffer=null;loadedMap=null;demo.disabled=false;
   tip.textContent='Tap Hear it for a recording, or select the patch again to reload the keys.'
  }
 }
}
$$('[data-keys]').forEach(b=>b.onclick=()=>{quiet();keyDialog.showModal();chooseMap(b.dataset.keys)});
$$('[data-map]').forEach(b=>b.onclick=()=>chooseMap(b.dataset.map));
keyDialog.onclose=()=>{++generation;request?.abort();quietKeys();keyBuffer=null;loadedMap=null};
