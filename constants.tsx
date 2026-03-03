
import { Subject, Grade, Semester, SubjectType, Specialization } from './types';

// مساعد لتحويل روابط يوتيوب العادية إلى روابط تضمين (Embed)
const embed = (url: string) => {
  const match = url.match(/(?:v=|is\/|embed\/|youtu.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : url;
};

// --- روابط الصف الأول ---
const arabicG1T1 = ["K8M3310USKY", "F4f2Pxe3mws", "6q8NkDs3SP0", "vwstyXdqPRU", "dwFQa5PgxSs", "4k9hC3ahcFw", "2Da0RHfx6LM", "ekBnuX5Jb-g", "mCnnTIj-1jw", "kc-Vc5wEwpk", "5BQz6eJfZio", "ujQqNlerWAE", "g7Gs1x7Wkyg", "EDowar2iDy4", "OEXkwmuProU", "YMTUaMZMnw4", "zG5nly-n6cc", "NkL45kPdBIY", "5Xlz6-R61wE", "qpomVmqK7fM", "iRzMcMjII4A", "CfEIp2zSVDk", "_O0OFcbUoOI", "WVJPb-G4DDY", "G2dNOa5d8H0", "uZYHl-eVigw", "W58wVR7noDQ", "LHCMkpjnwCw", "AERt3aA9syc", "NPW0a4qo6u8", "q2LDEPn6_9E", "ME8HGmOtDkg", "hCYmcyXysRQ", "TgIwAJVmuHE", "voTlhduSdyk", "sDR2bYiG8Tw", "R7MFn30N-Zs", "t2rurZB6YoA", "n4WBpYK5zr0", "UhZgkAVZ5XE", "EiwLmWA7LfA", "N284B6BIamI", "UhrXCGw-s6Q", "BmUAYtBeQaI", "4g-Y412sQmA", "-M_hYy2Y2KQ", "AClDrcX1nVI", "28qM7ZY2nPo", "lsXSzqfhYxo", "rFSIJ5K56vI", "fZRg1lgS5Hk", "KLctTg0uITM", "RwA1OfR7pv8", "3xoC07aoIGw", "ECMDXzCFkR8"].map(id => `https://www.youtube.com/embed/${id}`);
const arabicG1T2 = ["n5hbo1WjWTc", "QZD_eWZxzdw", "J-kVKyZAY2s", "nufvd-ZdFOM", "FfJwOdDM0LU", "8HDMB4_a7lo", "4QUOslEoCfs", "5e9Xt15lKnw", "LLfe09eZLBM", "M1RqLhWIDu8", "Td1ylJ2r7AE", "VqPh3uGft8M", "WxzM_5zW234", "hFkpa5Foh6Q", "pWUSXJKDI2Y", "qKHLAKsqEvU", "yvTs33TwYtA", "zoq9ulHmtnQ", "2rJgi7HtMGo", "3op_QapzYEc", "GSbB5RLq9pU", "Kiz0f2F-zfE", "LJezwRhb_5c", "Lcsl0_cVUiM", "SpvysX54j_o", "Yq9h1cRx0qk", "ZLSDPjcSk4I", "_zoKa0acd60", "bLyed7EXQ3c", "cA3NIoDVH8c", "gRzKd45t9Uk", "ggzr1HlOoz4", "hTdow7Vofno", "jZmDyJX3CaM", "mJoFstKSxD0", "pPYIf_xp66k", "sd0fU95mrbc", "tsRKp0AI9KQ", "u8wsGxljCmg", "vUajC97pTTM", "xnS1E7HfeIY", "B3A72xCcWyQ", "uz7ba0sufUM", "AEpoLQKLfM0", "X7WuHMDQ-f0", "hTdow7Vofno", "l3gRHOtd6DE", "y1igeYt0A5k", "ETm-oG8rm4g", "j0yni6m-Qls", "_jLjeGunD7A", "6U4HXdihQWA", "R7lp4ON1l1Y", "1FCP4yrnPQw", "MbVuFQFdghk", "AQiQvQlwRcs", "x7PZiGE5dhI", "sz_h55-38VM", "PsXCGXM21UY", "I6AuSL-whDs", "2JJS48XaQg8", "_dbB2vOpv28", "khJAZ9Jl6ws", "_s6RwLC46v0", "sgNcol4FwuA", "Ferp2ysTv24", "JmhHBUXF1bc", "ryEmtjKXqnw", "xpiiZMZUDIY", "a5WEX3ltcxY", "JnZfpbJ_91g", "ZtJGvH6LJ-c"].map(id => `https://www.youtube.com/embed/${id}`);

const englishG1 = ["fawhlkA5Wmk", "Js82TGDik3M", "QmIBzsjA2AQ", "ZJDFkDrCaLE", "SNOWBKsWmwU", "9-sCN6F3xW0"].map(id => `https://www.youtube.com/embed/${id}`);
const chemG1T1 = ["lUVg8kJ4lmQ", "7qXd3BpW28w", "s2wswCfYrns", "el8fClhUJ8g", "PcVCu-HSllg", "-eLiGWUHKYk", "xm9UPNRRgkA", "cwrLHd09YW0"].map(id => `https://www.youtube.com/embed/${id}`);
const chemG1T2 = ["gvf-TUX5BRU", "xv8cnj3w0zI", "TwTK98qLtjw", "DIA6YPz4rSk", "IixNmbgeLFU", "Fa65XesIeKw"].map(id => `https://www.youtube.com/embed/${id}`);
const physG1T1 = ["KqHBw797sgY", "TPLoywQT9_U", "HH3L3fEZx64", "vmo_vsaWL2o", "UBb0jexd4Kk", "ldSAaJfjOPg", "tngbY5EMcq0", "z3upGAmv3fg", "_6yx3oIhhI8", "2cVg88nJCYQ", "PgIKC-arbl0", "eFwXs8eDOQk"].map(id => `https://www.youtube.com/embed/${id}`);
const physG1T2 = ["iaVJLx7mCCI", "-AdIsbcNK7o", "9XIdcNzxkDw", "Fg4tIdzG5-A", "RJSVRB7ElVk", "OkmeB8ctdbY", "3kxUsgjFDf8"].map(id => `https://www.youtube.com/embed/${id}`);
const mathG1T1 = ["DtJnQA43iqo", "f4ziK-CpUXY", "H6wc-qQF11A", "8W6NjrP_n-Q", "BqwwOEQJ9qU", "R9ywQ--dTxg", "JnkIvxln8zg", "2graPRFxItg", "FL05qiMIHKs", "0XgIubXlf3Q", "GTaBQQe8GW8", "FFLCnuxep4g", "eB7zw-xVIao", "M08os6KFsTo", "i16cxAls8Go", "RGWxr-zAg-w"].map(id => `https://www.youtube.com/embed/${id}`);
const mathG1T2 = ["DEerALlFq86I", "nfrleyEwIWQ", "zUmVjownSEQ", "xk4zAlKs27s", "loc3jmuTPvQ", "m7OA-4x7ZYs", "N-U_nuJ09io", "LMgnPqXlup4"].map(id => `https://www.youtube.com/embed/${id}`);
const geoG1T1 = ["x_FmuSq009g", "ylEhl6cFpvc", "QgrRUiR7Tuk", "3GLej5etbSE", "Jw1BUviNxjA", "PhnJMaIMmx0", "iIniLiP2Igc", "xpbXUPj_4w8"].map(id => `https://www.youtube.com/embed/${id}`);
const geoG1T2 = ["pdbyceKMtKU", "fl9SGivbYrg", "8BZbNi2eHjY", "lAkZ78s6IIg", "ex0W9tD49X4", "r49IILOSCgc", "ZThpfyid3F4", "Ar6JYzuFhQM"].map(id => `https://www.youtube.com/embed/${id}`);
const compG1T1 = ["gPsESuRifSA", "9fzS2-Nh0Wk", "RHF0jXz9tnU", "Q6j88C7f9O8", "v83TuB-uXOo", "6ZAuRoOYnfM", "HKGT2Nr5CAA", "gqVOg1EqXh4", "oW0v3cSAWo0", "9ANt3v6LGJU", "Ofx4rw8oKcI", "yMSydBcOx9U"].map(id => `https://www.youtube.com/embed/${id}`);
const compG1T2 = ["lD5_BcSOCn0", "gORqc59YTQk", "ae8KI5j3R7g", "_FFYMI5fNN4", "PWv9o_BxWP4", "Uoy5h9ij94U"].map(id => `https://www.youtube.com/embed/${id}`);

const drawingG1T1 = ["uJLE_BI3BSk", "_8oDpBalLKg", "dZnhVnPuJqs", "aPzpnPkQwLY", "sSknus8Cptk", "gHHvD6hL2rs", "hjRv6QykrGQ", "0iyBwfxk_g0", "qaNZYvy0STk", "gQIThxZ2NmM", "ulbI-pLVoeY", "AjVHtH1Y9mE", "7kr2sPov9zY", "hmeTu60-cig", "ByEiTwPtvmg", "t56lKH5YWNA", "c7B54JoRadc", "FbVHZGlqROg", "vBFKi9_3fwk", "BEVgfN5uTIg", "w4HQwgt9dac", "piCDy4a9pdo", "RIBTzu5k3Fc", "0L1X7AlXTLI", "Zq_iJqqafkk", "zw1Jhnqg_e8", "AAEQDumdjDQ", "CQjELRgJA6g", "ss9uhTO58eY", "2ra8MwSouFY", "NRBdDu5Xteg", "jI-P39UytJs", "DRGL_umsmnM", "UetJHIpd0Yw", "tOxGTeLibws", "cCR1cM0pURs", "Roj6y9C4hYs", "-h12VS_uFJA", "dWY3aQYYXNE", "r9L_q9c5A7s", "5bp478k6eis", "fZJ1jYsi7eQ", "I6AIeh1ls9k", "4Txa7GiIAao", "WkYhIw4WZxE", "gw0H_Zo5c8c", "JTGCFCyb3Ls", "xEzGXI2qjdQ", "xPCkqrlXhUo"].map(id => `https://www.youtube.com/embed/${id}`);
const drawingG1T2 = ["pb3VDyYR96E", "Zp_lYhr12vc", "YsLHt4O2xN8", "J9nuGaCI3oA", "0dluPLymcsc", "bsChef7bz4E"].map(id => `https://www.youtube.com/embed/${id}`);
const safetyG1 = ["MbSNdYVfQ60", "OftRI_zpf9o", "2A5PWywkgMc", "jkHmVlPMFJU", "cwyAgeRiKGU", "xWhiaJWiJCk"].map(id => `https://www.youtube.com/embed/${id}`);
const nationalG1T1 = ["https://www.youtube.com/embed/8rNk801umqs"];
const nationalG1T2 = ["https://www.youtube.com/embed/UIf5DCvewD8"];
const basicsElecG1 = ["9YrdklFxsPM", "sEL3crbUABA", "up9CkP58o8w", "RM5eyC_trBg", "t4XQ5yWYEBE", "HL_rZor5rlA", "hMtT7WuuFPc", "PQFMXy2nhKQ", "t7TP59CYJiQ", "o3AjY2RpgAQ", "sJ4mZKPZUTY"].map(id => `https://www.youtube.com/embed/${id}`);
const mechMeasureG1 = ["ehYUpIVEQYw", "mbfGihcaafU", "nAPOSfOSy7A", "Dk29e3a-u7Q", "bULtyk_hWlY", "NK5jywIQ6Pk", "TOEKep9gR0g", "p_JYFGpEBUA"].map(id => `https://www.youtube.com/embed/${id}`);
const elecMeasureG1 = ["Tx0pjQqxilA", "ZAAu1XB33Ks", "2r2j8cz0wXA", "4oxAQKgHQK8", "tSYGjFLq0wA", "ZeetEZEbS7k", "mavwdLETpXc", "lGk-79Msbuw", "Iz1FLJrM7to", "EOXDo8vFdto", "HmVRyNdl3WE", "j58aQZ-4oWI", "IhIT--VoU_c", "e6eVKov6hWY", "lo2yzp-b0p8"].map(id => `https://www.youtube.com/embed/${id}`);

// --- روابط الصف الثاني ---
const arabicG2T1 = ["XMmYvtqeCvo", "gwfZ1r56hFw", "AiTdYwv4c_0", "pwNIH_fI2jE", "jVmQ9ylPIac", "rC2mP6lTS7w", "M6ILfPmnuVg", "OqqZ0ALA3YE", "m605SNELezk", "JOjtxRz48wU", "IxaPu8TGGGE", "DgFQpLOzs5M", "ySnQExDnBT4", "0Wrqix_e5tU", "8jZa_35XZfA", "5q_juh8rRzE", "JhyZJWxllxE", "2jg7fCWK8gQ", "M-t07SDJKp8", "0J7B0g3IRvg", "wd1fjoIVjvQ", "GhV34NuqTlg", "HDRuplBo-2Q", "rp_rrALV74I", "9uF8YffMmHs", "NqL6NUVOxuc", "sCy93cbb_fM", "IKEv4HS3JQk", "xw3JKrPdF3Q", "ARdghhkB8Qc", "AVnmCXt8mKU", "DktQCnHpMAo", "4xKvQovKHrE", "IsR0jXHaffU", "BJUOWH19kDY", "7n8OG40iGQM", "wWbj1VKzf70", "30ntFBSz40M", "uTBczaUyPbg", "sgNcol4FwuA", "ei4kfwKkNNg", "hXC-0UvwefM", "kZPlhPToOd4", "9H9VqmF3Ous", "JnZfpbJ_91g", "nBRpw9YbrkA", "9RVa3jS9HiI", "iMBqFhGFE-Q", "0TGt278UdbI"].map(id => `https://www.youtube.com/embed/${id}`);
const arabicG2T2 = ["Llznb5kOYdM", "ZYaAqlxZEy4", "V-NvEG0YmqE", "EuVp4e7kmdc", "rw8xDfhG8Lo", "XXDBoGOWS9U", "vfbfP0GhXlk", "NRkvXrq6o9A", "IjUhsfGGHv0", "kw1tInzk20E", "bP3-w_ytWKk", "r-GHonGV3Vg", "04ny3OPHrBI", "dXe4fjeLyNA", "GvN3wOGC8SE", "Fdw74oMCN1s", "NnWazIk57Og", "zylIzlyho0U", "JlTnPTdpnLw", "tCSPyMoGAVw", "tjTqLxxKh_k", "rT-pDUMNjKQ", "VieuoLX1-kA", "mirkK4gDn50", "gSrDqrpcuUA", "psNthUcuQJc", "j_kfHOIjY8I", "sYn4bD7ezvo", "q2qwN3U2bAM", "OagrNBhUpBU", "5yR9ajvceJI", "TzDhDR-AKyM", "MPU0XJh5McU", "cLsRrZtgIfw", "mB0Y6b2ugMM", "Tl-xjrXOJCk", "E8lLBUe-N3U", "UE5-UIS9wwA", "sgNcol4FwuA", "xhRWoXu03ak", "vVxyi6vb_jw", "RSH40n99m_U", "VYyPKsUi-0I", "gusxbh4q1a8", "y1SA5tU7z4E", "_ZwhjR2y7AY", "JnZfpbJ_91g"].map(id => `https://www.youtube.com/embed/${id}`);

const englishG2T1 = ["S0vGpF0dQ4U", "qnwON1hi20s", "lIcvbz0gbf0", "6d6GJUC5quQ", "jlwii9yJWo8", "Gw7DQTQCVqw", "mUESgF0F6H4", "0AYFpacYhFU", "rnY5QqIZ60M", "gCW2GRxL1OE", "pLxKUSqvv-E", "Ogq_V5PR2eg", "9a-uzuAtGHE"].map(id => `https://www.youtube.com/embed/${id}`);
const mathG2T1 = ["NPsYsoTyOm4", "CGtrZUEqZWU", "RVryebxb_P4", "2cApZ8pSCuk", "liU48IQTJOA", "_7GZ9Q9CV2g", "P7KWQRkDr1c", "YxG4HkfTt3w", "m9VRAkBu7_Y", "06Qd7KAhy0Y", "TTac2Srg3xY"].map(id => `https://www.youtube.com/embed/${id}`);
const mathG2T2 = ["pxka1Y1w8bA", "NvJKXU9qgBE", "DEihGABcrsM", "19hvLDjbli4", "HETSt7yN7rM", "P3AlaxWUSvw", "mMNtztYPrFQ", "Buqtt0TRO9I", "jAFXbT-rsT8", "NKPrAblLIpg", "1FGFKb8Hdm8", "FIICW1-GyA4", "tNuvaQ2Th90", "lsmp2K12EIY", "ILl-e-llRas", "WnL3lUNfqKU", "V8Y7asb2VW8", "6mZ6n30nlE4", "t7cTI6eyj4k", "EB1U0k_ky4A", "7sG6qKD7_98", "Kn3uK5QGlJs", "Bh4DEAVVw4U", "ILn49cwzJ0w", "qlbqjiOhy4U", "C9xKSodXMtw", "gG_KWCQon8A", "PvDVjy515MA", "5EA7psAVDQw", "0rqpMfaXSho", "K18X4KMZGbo", "qXPKkeox30k", "-XJyRQ-BjnY", "WbtJS-5koQo", "2NzaZj06-jQ", "Mu5IIs48W5k", "ORGUdtpDAJI", "6j-KMOR2A2U", "COD0k5kq3n0", "PjsXyqwZSn4", "xMPOVPo1O-Y", "-fGI0R9SHqM", "flnJVHMz4PQ", "LbOtteLxD_I", "LLQhpPwQnKY", "80AV9G4xvTg", "km_b3qFwFG0", "A8OIYOaGEUw", "SKf3D6IVmIA", "bFwCsXdXlhE", "kBle7ZboWbM", "DGul2CDz_es", "3v87LNQjwzE", "JEgMH-Q6HOw", "VhS-HNM4hJA", "cEzEAriiDWs", "L7X-9Z3ZlHA", "KnkUiTJ4Jmg", "Zx9WXn42apo"].map(id => `https://www.youtube.com/embed/${id}`);
const physG2T1 = ["72iQCmZuDqs", "coRwFPVDFeg", "4mcthiIdIX0", "Ea2V96gTW-E", "lTkKPQn5bWQ", "YI_CnnlKXNw", "3cGrMV53i9M", "B6AGiIe8GQY", "GHt123mmU7Y", "fv7N0iOx3tQ", "S1kfHniPblQ"].map(id => `https://www.youtube.com/embed/${id}`);
const physG2T2 = ["sUINm_47Fzw", "zbMuBRquJkI", "vHUNce21P2Q", "jghFQBg54YI", "EKGoNh9o1_Q", "fQyneeXDQ3E", "uCBIANssn4E"].map(id => `https://www.youtube.com/embed/${id}`);
const compG2 = ["EoDL7klsctk", "LBwP2QAWMWA", "Eer9Pra31_U", "7IiDdfhIH_Y", "0IYMQWtJCCA", "e4RFKvPCYVs", "SCVyqrPYSL0", "bEnhxDhDGX4", "9cyej5dZoEU", "He05gIVMQEc", "jIdUznhPZYw", "seqIS4ooPCk", "hOuCyYADKqs", "AqLFlezq_j0", "5ZwcswRCHRI", "fZnXD2ytdtI", "FO2noByIc8I"].map(id => `https://www.youtube.com/embed/${id}`);

// --- روابط الصف الثالث ---
const arabicG3 = ["5cZS3SPhz2M", "c535EW2GH0I", "UuF7Pjge524", "MSYPwk6dqH8", "2PotwD3Kglc", "C4cST-P-wXE", "7dzEK9SbkJw", "EtpHAPi4gDc", "hzufe2PAZZ0", "5gbm4It9m8o", "bTM6jzkgMm8", "1qV7TZmGeYE", "Wv_1ay9XViU", "QtC6H69TsPY", "j7AnSIhBN7U", "q2gGBrc7_x8", "NtC83-qQjxs", "Lc8E4lH-qGQ", "cQ0J0ujaTGw", "fgo-N8uHj-I", "RdtpfeXZhN0", "yg3qHwr20Nk", "EYyuhTK7kAk", "m481Bd8eNXc", "HKI44V9bS7s", "iTClK_o8ACY", "WgMJGS-xqpE", "sOIxiJoEkJA", "OLKDi7PXUMc", "OzjJ_R-Laxs"].map(id => `https://www.youtube.com/embed/${id}`);
const englishG3 = ["WWq0tKkG34Y", "o9-0kilzqDU", "uJXGVUGZvtw", "5qjJApZ7nos", "6d6GJUC5quQ", "8l_IlR82_Y4", "PXr2xHbrO_c", "QYGUMe-38xs", "FEL1kalnoe4", "XaBfhWAjL1E", "lc4Rt67Whw", "ztDMeqAKbTY", "sOmWvvLdaHo", "QonR2n311nw"].map(id => `https://www.youtube.com/embed/${id}`);
const mathG3 = ["J8-GXsDgHHw", "rO0om2IbG0w", "ysmYa1cPWRg", "X5P6gzgR30g", "Jn9193sPENo", "NgS8mTtCHxg", "gZs8HItFX50", "rGcmZmmIhVw", "_IbgymL04sg", "u40GCOBW-Ko", "mS09Fd8W2hM", "iWDnfoDpLCc", "ZiSLXivkUa8", "nIg5KmlQzlg", "ZLouG4JcyUo", "iEVZWbjTOwg", "ShThLxOqfHQ", "bp2F8nvIXG0", "jVKq8FLRShc", "1xduuMvBUoM", "G1As04iaQKw", "-9SbYeKcOWs", "UHzC2FNhZ4c", "1TMaogYJZFo", "Ate94nzjdm8", "0f0wbKvdWjQ", "vw_XxrxYq5Q", "ja59EdIi2H0", "fVD7IL9BfT4", "o9KrPX6tE_M", "GhTg_cFvHF8", "3lLA_n2S8hs", "vZ6YijAd49Y", "ml4MCUQvaGE", "ZDysy63xEMk", "ez01bLNbThI", "NGGxdAV98ZI", "Q2HOF0KUYrQ", "R7AeL0flDls", "SxXuX2ccaOs", "sHhaIoZkfzY", "N5ahMCC0lkQ", "fn781Sr-27s", "naygDARKp9c", "Jp8IImKmRl8", "janBOC9SV94", "aQ2xd1qyv_I", "PmldeEx7qkA", "yS3Q8UM5tOE", "Q7JPwT3cutc", "enBTyevua8U", "XqzXLXBYgoA", "w9VQlvTALi8", "lKwZKbR13hI", "4mPAoz6w_ac", "iGXI2sZ4Tec", "w5_HVBMcPuE", "kbUHeFz_4w8"].map(id => `https://www.youtube.com/embed/${id}`);
const physG3 = ["xX4-5ZhOXSY", "7rUHHiCTLyY", "kUz6DblrWtM", "IlTNslpht2E", "Pt5PbhKxkdA", "8h1WgvWH0CA", "ShhUj_Og27w", "_HH-OgsSAQQ", "tlkKkDBt4cc", "xCzaOD9nI2Q", "e14SJMtQSEo", "-cSqegBVLhY", "Hz_A0qEhil0", "p2lGpsUkS1s", "P0myoWxplqM", "j7D7PofEEbo", "nVTOMRZRNnI", "3U0FyBQGSZI", "s95aBdC7bv8", "gmZmpBOmvuE", "oa-g8Tln9yI", "msWz-k42RiU", "VCazpoRrnoM", "RRcUixQPCXM", "j6Rhnv33mXM", "w9zA3k8mYps", "aRVPUBtRsVw", "SJjwH6-yTcc", "O77NmM1VNTY", "8yk-cO1RYdM", "iJ4_kG8us7Y", "ljRkjAGGHek", "ekEHl2PT4V4", "N5gGJ_cthc8", "L5EJ82t8FY8", "MvvXc6vwOBg", "gcL_QXfPf1k", "nt1ug5MJiH8", "HYRatgcojcM", "z1psn4_tRTQ", "-EfH9WGnCag"].map(id => `https://www.youtube.com/embed/${id}`);
const compG3 = ["7waJjzfGJ-c", "P5FZlO7u9ME", "HyT1BsM4vts", "AcIcVrxEZbk", "8eiZyJXnmHg", "9y0dAAVvfNE", "sjGub_h_oHs", "wE8swpkeKrU", "lrEQgp1lQxg", "nOVkZl6zsUM", "p6l7QTUqcrQ", "GHedVWNmuTU", "ijI6sFlMdMs", "f0wjwg1LW70", "W6oEQXZfG5o", "sd0Ma_HmKZU", "GEuU2JeR_lM", "9vzz0EWqI3Q", "aPm8gSQzjaQ", "mF0qtgmFykY", "7waJjzfGJ-c", "AcXIxzC3MGw"].map(id => `https://www.youtube.com/embed/${id}`);

const labsTechG3 = ["s11HIKWeCXE", "PhYa8Hc70zU", "BcaaElJYw4E", "b6rJk312d2I", "t-pSw1jyeTk", "lgLgliDiuxY", "M3jLTTp76vE", "n2Q7MVs6fPI", "0bjk4_PE5vA", "DAcRbYzG5-s", "mF2A1J6oVak", "bB4Xnq_6Cew"].map(id => `https://www.youtube.com/embed/${id}`);
const stationsTechG3 = ["zItIp4ESCUU", "sICoFoc-5QE", "VYr64YFi9HA", "FurCHUcFmC0", "2-f46TTwPoE", "7awJy3Wbd5o", "6Dx0l72TbgA", "smfrDiOsLfQ", "f94J-QvvpBQ", "OJEAJKLYrvc", "BiB8OjgXHmk", "6kZMbm1f04k", "Ralib2UZ1sA", "M3-9_M0_Ro4", "dnhl1EOqgZ8"].map(id => `https://www.youtube.com/embed/${id}`);
const networksTechG3 = ["xfLSIGUxjNE", "16-6Xxmia9Y", "BiB8OjgXHmk", "6kZMbm1f04k", "Ralib2UZ1sA", "ZBRBWy44pko", "5oQJOAMknPg", "UBHHdjANK7c", "JvvnhZvbBNc", "xpm4lSAS-Z4", "jdtWEYHhA84", "eTF37JcyjC8", "YwVXG-Yba9E", "Vnn-OOmP5dw", "x8C_oUsGcD4", "oESXw63MHcM", "1tUgVG8GtUc"].map(id => `https://www.youtube.com/embed/${id}`);

export const MOCK_SUBJECTS: Subject[] = [
  // --- الصف الأول ---
  // ثقافية
  { id: '1-c-1', name: 'اللغة العربية', type: SubjectType.Cultural, icon: '📖', grade: Grade.First, semester: [Semester.First], videoUrls: arabicG1T1 },
  { id: '1-c-1-t2', name: 'اللغة العربية', type: SubjectType.Cultural, icon: '📖', grade: Grade.First, semester: [Semester.Second], videoUrls: arabicG1T2 },
  { id: '1-c-2', name: 'اللغة الإنجليزية', type: SubjectType.Cultural, icon: '🔤', grade: Grade.First, semester: [Semester.First, Semester.Second], videoUrls: englishG1 },
  { id: '1-c-3', name: 'الكيمياء', type: SubjectType.Cultural, icon: '🧪', grade: Grade.First, semester: [Semester.First], videoUrls: chemG1T1 },
  { id: '1-c-3-t2', name: 'الكيمياء', type: SubjectType.Cultural, icon: '🧪', grade: Grade.First, semester: [Semester.Second], videoUrls: chemG1T2 },
  { id: '1-c-4', name: 'الفيزياء', type: SubjectType.Cultural, icon: '⚛️', grade: Grade.First, semester: [Semester.First], videoUrls: physG1T1 },
  { id: '1-c-4-t2', name: 'الفيزياء', type: SubjectType.Cultural, icon: '⚛️', grade: Grade.First, semester: [Semester.Second], videoUrls: physG1T2 },
  { id: '1-c-5', name: 'الرياضيات', type: SubjectType.Cultural, icon: '📐', grade: Grade.First, semester: [Semester.First], videoUrls: mathG1T1 },
  { id: '1-c-5-t2', name: 'الرياضيات', type: SubjectType.Cultural, icon: '📐', grade: Grade.First, semester: [Semester.Second], videoUrls: mathG1T2 },
  { id: '1-c-6', name: 'الجغرافيا', type: SubjectType.Cultural, icon: '🌍', grade: Grade.First, semester: [Semester.First], videoUrls: geoG1T1 },
  { id: '1-c-6-t2', name: 'الجغرافيا', type: SubjectType.Cultural, icon: '🌍', grade: Grade.First, semester: [Semester.Second], videoUrls: geoG1T2 },
  { id: '1-c-7', name: 'الحاسب الآلي', type: SubjectType.Cultural, icon: '💻', grade: Grade.First, semester: [Semester.First], videoUrls: compG1T1 },
  { id: '1-c-7-t2', name: 'الحاسب الآلي', type: SubjectType.Cultural, icon: '💻', grade: Grade.First, semester: [Semester.Second], videoUrls: compG1T2 },
  // فنية
  { id: '1-t-1', name: 'رسم فني', type: SubjectType.Technical, icon: '🎨', grade: Grade.First, semester: [Semester.First], videoUrls: drawingG1T1 },
  { id: '1-t-1-t2', name: 'رسم فني', type: SubjectType.Technical, icon: '🎨', grade: Grade.First, semester: [Semester.Second], videoUrls: drawingG1T2 },
  { id: '1-t-2', name: 'أمن صناعي', type: SubjectType.Technical, icon: '🦺', grade: Grade.First, semester: [Semester.First, Semester.Second], videoUrls: safetyG1 },
  { id: '1-t-3', name: 'تربية وطنية', type: SubjectType.Technical, icon: '🇪🇬', grade: Grade.First, semester: [Semester.First], videoUrls: nationalG1T1 },
  { id: '1-t-3-t2', name: 'تربية وطنية', type: SubjectType.Technical, icon: '🇪🇬', grade: Grade.First, semester: [Semester.Second], videoUrls: nationalG1T2 },
  { id: '1-t-4', name: 'أساسيات هندسة كهربية', type: SubjectType.Technical, icon: '⚡', grade: Grade.First, semester: [Semester.First, Semester.Second], videoUrls: basicsElecG1 },
  { id: '1-t-5', name: 'أجهزة قياس ميكانيكية', type: SubjectType.Technical, icon: '📏', grade: Grade.First, semester: [Semester.First, Semester.Second], videoUrls: mechMeasureG1 },
  { id: '1-t-6', name: 'أجهزة قياس كهربية', type: SubjectType.Technical, icon: '🔌', grade: Grade.First, semester: [Semester.First, Semester.Second], videoUrls: elecMeasureG1 },
  { id: '1-t-7', name: 'خامات كهربية', type: SubjectType.Technical, icon: '🧱', grade: Grade.First, semester: [Semester.First, Semester.Second] },
  { id: '1-t-8', name: 'معمل مياه', type: SubjectType.Technical, icon: '💧', grade: Grade.First, semester: [Semester.First, Semester.Second] },
  { id: '1-t-9', name: 'معمل صرف', type: SubjectType.Technical, icon: '🚰', grade: Grade.First, semester: [Semester.First, Semester.Second] },
  { id: '1-t-10', name: 'تقنيات مياه', type: SubjectType.Technical, icon: '🏗️', grade: Grade.First, semester: [Semester.First, Semester.Second] },
  { id: '1-t-11', name: 'منظومة صرف', type: SubjectType.Technical, icon: '🌀', grade: Grade.First, semester: [Semester.First, Semester.Second] },

  // --- الصف الثاني ---
  // ثقافية
  { id: '2-c-1', name: 'اللغة العربية', type: SubjectType.Cultural, icon: '📖', grade: Grade.Second, semester: [Semester.First], videoUrls: arabicG2T1 },
  { id: '2-c-1-t2', name: 'اللغة العربية', type: SubjectType.Cultural, icon: '📖', grade: Grade.Second, semester: [Semester.Second], videoUrls: arabicG2T2 },
  { id: '2-c-2', name: 'اللغة الإنجليزية', type: SubjectType.Cultural, icon: '🔤', grade: Grade.Second, semester: [Semester.First], videoUrls: englishG2T1 },
  { id: '2-c-3', name: 'الرياضيات', type: SubjectType.Cultural, icon: '📐', grade: Grade.Second, semester: [Semester.First], videoUrls: mathG2T1 },
  { id: '2-c-3-t2', name: 'الرياضيات', type: SubjectType.Cultural, icon: '📐', grade: Grade.Second, semester: [Semester.Second], videoUrls: mathG2T2 },
  { id: '2-c-4', name: 'الفيزياء', type: SubjectType.Cultural, icon: '⚛️', grade: Grade.Second, semester: [Semester.First], videoUrls: physG2T1 },
  { id: '2-c-4-t2', name: 'الفيزياء', type: SubjectType.Cultural, icon: '⚛️', grade: Grade.Second, semester: [Semester.Second], videoUrls: physG2T2 },
  { id: '2-c-5', name: 'الحاسب الآلي', type: SubjectType.Cultural, icon: '💻', grade: Grade.Second, semester: [Semester.First, Semester.Second], videoUrls: compG2 },
  // فنية
  { id: '2-t-1', name: 'تخطيط', type: SubjectType.Technical, icon: '📅', grade: Grade.Second, semester: [Semester.First, Semester.Second] },
  { id: '2-t-2', name: 'معمل مياه', type: SubjectType.Technical, icon: '💧', grade: Grade.Second, semester: [Semester.First, Semester.Second] },
  { id: '2-t-3', name: 'معمل صرف', type: SubjectType.Technical, icon: '🚰', grade: Grade.Second, semester: [Semester.First, Semester.Second] },
  { id: '2-t-4', name: 'شبكات مياه', type: SubjectType.Technical, icon: '🕸️', grade: Grade.Second, semester: [Semester.First, Semester.Second] },
  { id: '2-t-5', name: 'شبكات صرف', type: SubjectType.Technical, icon: '🎢', grade: Grade.Second, semester: [Semester.First, Semester.Second] },
  { id: '2-t-6', name: 'تنقية مياه', type: SubjectType.Technical, icon: '✨', grade: Grade.Second, semester: [Semester.First, Semester.Second] },
  { id: '2-t-7', name: 'معالجة صرف', type: SubjectType.Technical, icon: '♻️', grade: Grade.Second, semester: [Semester.First, Semester.Second] },

  // --- الصف الثالث (مشترك ثقافي) ---
  ...[Specialization.Labs, Specialization.Stations, Specialization.Networks].flatMap(spec => [
    { id: `3-${spec}-c1`, name: 'اللغة العربية', type: SubjectType.Cultural, icon: '📖', grade: Grade.Third, semester: [Semester.First, Semester.Second], specialization: spec, videoUrls: arabicG3 },
    { id: `3-${spec}-c2`, name: 'اللغة الإنجليزية', type: SubjectType.Cultural, icon: '🔤', grade: Grade.Third, semester: [Semester.First, Semester.Second], specialization: spec, videoUrls: englishG3 },
    { id: `3-${spec}-c3`, name: 'الرياضيات', type: SubjectType.Cultural, icon: '📐', grade: Grade.Third, semester: [Semester.First, Semester.Second], specialization: spec, videoUrls: mathG3 },
    { id: `3-${spec}-c4`, name: 'الفيزياء', type: SubjectType.Cultural, icon: '⚛️', grade: Grade.Third, semester: [Semester.First, Semester.Second], specialization: spec, videoUrls: physG3 },
    { id: `3-${spec}-c5`, name: 'الحاسب الآلي', type: SubjectType.Cultural, icon: '💻', grade: Grade.Third, semester: [Semester.First, Semester.Second], specialization: spec, videoUrls: compG3 },
  ]),
  // فني تخصصي صف ثالث
  { id: '3-lab-t', name: 'المواد الفنية المعملية', type: SubjectType.Technical, icon: '🔬', grade: Grade.Third, semester: [Semester.First, Semester.Second], specialization: Specialization.Labs, videoUrls: labsTechG3 },
  { id: '3-sta-t', name: 'المواد الفنية المحطات', type: SubjectType.Technical, icon: '🏗️', grade: Grade.Third, semester: [Semester.First, Semester.Second], specialization: Specialization.Stations, videoUrls: stationsTechG3 },
  { id: '3-net-t', name: 'المواد الفنية للشبكات', type: SubjectType.Technical, icon: '🕸️', grade: Grade.Third, semester: [Semester.First, Semester.Second], specialization: Specialization.Networks, videoUrls: networksTechG3 },
  // Fix TypeScript error by casting the subject object during mapping to handle the missing description property before it is generated.
].map(s => ({...s, description: (s as any).description || `منهج ${s.name} لطلاب ${s.grade}`})) as Subject[];

export const INSPIRATIONAL_QUOTE = "العلم والعمل هما الركيزتان الأساسيتان لبناء مستقبل وطننا وتطوير قطاع المياه والصرف الصحي";
