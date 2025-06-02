import styled from 'styled-components';

export const MainContent = styled.main`
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  
    .courses {
        width: 100%;
        display: flex;
        justify-content: center;
        background-color: #FFFFFF;

        > div {
            width: 1920px;
            padding: 100px 300px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;

            > h2 {
                font-size: 48px;
                font-weight: 700;
            }

            .course-list {
                display: flex;
                flex-wrap: wrap;
                margin-top: 30px;

                > a > .course-card {
                    width: 600px;
                    height: 302px;
                    background-color: #F9F9F9;
                    box-shadow: -10px 10px 20px rgba(0, 0, 0, 0.1);
                    margin: 30px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    padding-left: 20px;
                    text-align: center;

                    > p {
                        text-transform: uppercase;
                        font-size: 34px;
                        font-weight: 700;
                        width: 300px;
                        color: #000000;
                    }

                    > div {
                        width: 300px;
                        height: 100%;
                        background-size: contain;
                        background-repeat: no-repeat;
                        background-position: center;
                    }
                }
            }
        }
    }
    
    .advantages {
        width: 100%;
        display: flex;
        justify-content: center;
        background-color: #000000;
        color: #FFFFFF;

        > div {
            width: 1920px;
            padding: 100px 300px 0 300px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;

            > h2 {
                font-size: 48px;
                font-weight: 700;
                text-align: center;
            }

            > div {
                display: flex;
                justify-content: center;
                align-items: center;
                margin-top: 50px;
                flex-wrap: wrap;

                margin-bottom: 50px;

                > p {
                    width: 400px;
                    font-size: 28px;
                    position: relative;
                    margin: 20px;
                    text-align: center;

                    &::before {
                        content: "";
                        display: block;
                        width: 50px; 
                        height: 100%; 
                        background-image: url(/images/keys.png);
                        background-size: contain;
                        background-repeat: no-repeat;
                        position: absolute;
                        top: 0;
                        left: 0;
                    }

                    &::after {
                        content: "";
                        display: block;
                        width: 50px; 
                        height: 100%; 
                        background-image: url(/images/keys.png); 
                        background-size: contain;
                        background-repeat: no-repeat;
                        transform: scaleX(-1);
                        position: absolute;
                        top: 0;
                        right: 0; 
                    }
                }
            }    

            > p {
                font-size: 48px;
                font-weight: 700;
                margin-top: 100px;
            }

            > div:last-child {
                width: 100%;
                display: flex;
                justify-content: center;
                align-items: center;
                flex-wrap: wrap;


                > div {
                    width: 50%;
                    height: 500px;
                }

                > div:first-child {
                    background-image: url(/images/benefits.png);
                    background-size: 150%;
                    background-repeat: no-repeat;
                    background-position-y: -260px;
                    background-position-x: -150px;
                }

                > div:last-child {
                    text-align: center;
                    height: 100%;
                    padding-top: 50px;

                    > p {
                        color: #FFFFFF;
                        font-size: 22px;
                        border-bottom: 3px solid #4066ff;
                        margin-bottom: 30px;
                        padding-bottom: 20px;
                    }

                    > p:last-child {
                        border-bottom: 0;
                    }
                }
            }                  
        }
    }

    .teaching-method {
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: flex-start;
        background-color: #4066FF;
        color: #FFFFFF;
        text-align: center;

        > div {
            width: 1920px;
            padding: 100px 300px 100px 300px;
            display: flex;
            flex-direction: column;
            align-items: center;

            > h2:nth-child(1) {
                font-size: 48px;
                font-weight: 700;
            }

            > div:nth-child(2) {
                margin-top: 100px;

                > div:first-child {
                    width: 100%;
                    height: 40px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    padding-left: 90px;

                    > hr {
                        width: 900px;
                        border: 3px solid #FFFFFF;
                    }
                    
                    > div:nth-child(2) {
                        width: 30px;
                        height: 30px;
                        background-color: #4066FF;
                        border: 12px solid #FFFFFF;
                        border-radius: 50%;
                        position: relative;
                        left: -930px;
                    }

                    > div:nth-child(3) {
                        width: 30px;
                        height: 30px;
                        background-color: #4066FF;
                        border: 12px solid #FFFFFF;
                        border-radius: 50%;
                        position: relative;
                        left: -490px;
                    }

                    > div:nth-child(4) {
                        width: 30px;
                        height: 30px;
                        background-color: #4066FF;
                        border: 12px solid #FFFFFF;
                        border-radius: 50%;
                        position: relative;
                        left: -60px;
                    } 
                }

                > div:last-child {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;

                    > div {
                        width: 400px;
                        text-align: center;
                    
                        h3 {
                            font-size: 34px;
                        }

                        p {
                            font-size: 18px;
                        }
                    }
                }
            }

            > h2:nth-child(3) {
                font-size: 48px;
                font-weight: 700;
                margin-top: 100px;
            }

            > div:nth-child(4) {
                margin-top: 100px;
                display: flex;

                > div {
                    width: 403px;
                    height: 205px;
                    border: 1px solid #FFFFFF;
                    border-radius: 10px;
                    text-align: center;
                    margin: 10px;

                    h2 {
                        font-size: 34px;
                    }

                    p {
                        text-align: justify;
                        font-size: 16px;
                        margin: 10px;
                    }
                }
            }
        }
    }

    .how-it-works  {
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: flex-start;
        background-color: #FFFFFF;
        color: #000000;

        > div {
            width: 1920px;
            padding: 100px 300px 100px 300px;
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;

            > h2 {
                font-size: 48px;
                font-weight: 700;
            }

            > h2:nth-child(2) {
                width: 700px;
                margin-top: 100px;
            }

            > div {
                margin-top: 70px;

                p {
                    font-size: 20px;
                    width: 550px;
                    border-bottom: 4px solid #4066FF;
                    padding: 30px 0;
                }

                p:last-child {
                    border-bottom: 0;
                }
            }

            > a > button {
                all: unset;
                margin-top: 100px;
                font-size: 34px;
                color: #FFFFFF;
                width: 382px;
                height: 75px;
                background-color: #4066FF;
                border-radius: 15px;
            }
        }
    }

    @media(max-width: 1920px) {
        .courses {
            width: 100%;
            display: flex;
            justify-content: center;
            background-color: #FFFFFF;

            > div {
                width: 100%;
                padding: 100px 100px;

                > h2 {
                    font-size: 38px;
                }

                .course-list {
                    display: flex;
                    flex-wrap: wrap;
                    margin-top: 20px;
                    justify-content: center;

                    > a > .course-card {
                        width: 500px;
                    
                        > p {
                            font-size: 24px;
                        }                   
                    }
                }
            }
        }

        .advantages {
            width: 100%;

            > div {
                width: 100%;
                padding: 100px 50px 0 50px;

                > h2 {
                    font-size: 38px;                  
                }

                > div {     
                    > p {
                        font-size: 20px;                      
                    }
                }    

                > div:last-child {    

                    padding-right: 100px;

                    > div:first-child {
                        background-size: cover;
                        background-position: center;
                        background-position-y: -100px;
                    }     

                    > div:last-child {
                        > p {
                            font-size: 18px;
                        }
                    }              
                }                  
            }
        }
    }
    
    @media(max-width: 1320px) {
        .courses {
            width: 100%;
            display: flex;
            justify-content: center;
            background-color: #FFFFFF;

            > div {
                width: 100%;
                padding: 100px 50px;

                > h2 {
                    font-size: 38px;
                }

                .course-list {
                    display: flex;
                    flex-wrap: wrap;
                    margin-top: 20px;
                    justify-content: center;

                    > a > .course-card {
                        width: 400px;
                    
                        > p {
                            font-size: 24px;
                        }                   
                    }
                }
            }
        }

        .teaching-method {
            > div {
                width: 100%;
                padding: 100px 100px 100px 100px;

                > h2:nth-child(1) {
                    font-size: 30px;
                }

                > div:nth-child(2) {

                    > div:first-child {
                        padding-left: 90px;

                        > hr {
                            width: 600px;
                        }
                        
                        > div:nth-child(2) {
                            left: -610px;
                        }

                        > div:nth-child(3) {
                            left: -340px;
                        }

                        > div:nth-child(4) {
                            left: -70px;
                        } 
                    }

                    > div:last-child {
                        > div {
                            width: 300px;
                            text-align: center;
                        
                            h3 {
                                font-size: 30px;
                            }

                            p {
                                font-size: 16px;
                            }
                        }
                    }
                }

                > h2:nth-child(3) {
                    font-size: 28px;
                }

                > div:nth-child(4) {

                    > div {
                        width: 250px;

                        h2 {
                            font-size: 24px;
                        }

                        p {
                            font-size: 14px;
                        }
                    }
                }
            }
        }
    }

    @media(max-width: 1020px) {
        .courses {
            width: 100%;
            display: flex;
            justify-content: center;
            background-color: #FFFFFF;

            > div {
                width: 100%;
                justify-content: center;
                align-items: center;

                > h2 {
                    font-size: 28px;
                    text-align: center;
                }

                .course-list {
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: center;

                    > a > .course-card {
                        width: 350px;
                        height: 150px;        
                        display: flex;
                        flex-direction: column;
                        justify-content: center;
                        align-items: center;
                        position: relative;
                        
                        > p {
                            font-size: 14px;
                            height: 30px;
                            padding-top: 5px
                        }                  
                    }
                }
            }
        }

          .advantages {
            width: 100%;

            > div {
                width: 100%;
                padding: 100px 10px 0 10px;

                > h2 {
                    font-size: 28px;                  
                }

                > div {     
                    > p {
                        font-size: 18spx;                      
                    }
                }    

                > div:last-child {   

                    background-image: url(/images/benefits.png);
                    background-size: cover;
                    background-repeat: no-repeat;
                    background-position: center;
                    background-position-y: -120px;

                    justify-content: center;
                    align-items: center;
                    padding: 0;

                    > div:first-child {
                        display: none;                       
                    }     

                    > div:last-child {
                        width: 100%;
                        > p {
                            font-size: 14px;
                        }
                        background-color: rgba(0, 0, 0, 0.7);
                    }              
                }                  
            }
        }
    } 

    @media(max-width: 900px) {
        .teaching-method {
            > div {
                width: 100%;
                padding: 10px;

                > h2:nth-child(1) {
                    font-size: 30px;
                }

                > div:nth-child(2) {
                    width: 100%;
                    margin-top: 50px;                    
                    
                    > div:first-child {
                        display: none;
                    }

                    > div:last-child {
                        width: 100%;
                        display: flex;
                        flex-direction: column;
                        justify-content: center;
                        align-items: center;
                        flex-wrap: wrap;
                        flex-wrap: wrap;
                        > div {
                            width: 300px;
                            text-align: center;
                            border-bottom: 2px solid #FFFFFF;
                            margin-bottom: 20px;
                        
                            h3 {
                                font-size: 25px;
                            }

                            p {
                                font-size: 16px;
                            }
                        }

                        > div:last-child {
                            border-bottom: 0;
                        }
                    }
                }

                > h2:nth-child(3) {
                    font-size: 30px;
                }

                > div:nth-child(4) {
                    width: 100%;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    flex-wrap: wrap;
                    flex-wrap: wrap;
                    > div {
                        width: 250px;

                        h2 {
                            font-size: 24px;
                        }

                        p {
                            font-size: 14px;
                        }
                    }
                }
            }
        }

        .how-it-works  {
            width: 100%;
            > div {
                width: 100%;
                padding: 10PX;

                > h2 {
                    font-size: 30px;
                }

                > h2:nth-child(2) {
                    width: 100%;
                    margin-top: 100px;
                }

                > div {
                    margin-top: 70px;

                    p {
                        font-size: 18px;
                        width: 100%;
                        border-bottom: 4px solid #4066FF;
                        padding: 30px 0;
                    }

                    p:last-child {
                        border-bottom: 0;
                    }
                }

                > a > button {
                    all: unset;
                    margin-top: 100px;
                    font-size: 34px;
                    color: #FFFFFF;
                    width: 382px;
                    height: 75px;
                    background-color: #4066FF;
                    border-radius: 15px;
                }
            }
        }
    }
`;
