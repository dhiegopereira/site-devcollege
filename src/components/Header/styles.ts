import styled from 'styled-components';

export const HeaderContainer = styled.header`
  width: 100%;
  background-color: #000000;
  display: flex;
  justify-content: center;

  .top-section {
    width: 1920px;
    height: 750px;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    padding: 0 300px;

    .logo-container {
      width: 1407px;
      height: 80px;
      margin-top: 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;

      .logo {
        width: 312px;
      }
      
      .menu-icon {
        width: 312px;
        display: none;
      }

      .nav-links {
        display: flex;
        justify-content: space-around;
        flex-grow: 1;

        a {
          display: flex;
          flex-direction: column;
          color: #ffffff;
          font-size: 17px;
          text-decoration: none;
          margin-right: 45px;
        }

        a:first-child {
          margin-left: 60px;
        }
      }

      button {
        all: unset;
        width: 205px;
        height: 62px;
        background-color: #4066FF;
        color: #ffffff;
        text-align: center;
        border-radius: 2rem;
        cursor: pointer;
        font-size: 20px;
      }
    }

    .description-container {
      width: 1407px;
      height: 100%;
      display: flex;
      align-items: center;
      color: #ffffff;

      .text-content {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;

        h2 {
          font-size: 42px;
          font-weight: 700;
        }

        p {
          margin-top: 20px;
          font-size: 20px;
          font-weight: 500;
          line-height: 30px;
        }
      }

      .image-container {
        width: 100%;
        height: 100%;
        background-image: url('/images/description.png');
        background-size: cover;
        background-repeat: no-repeat;
        background-position-y: -100px;
        background-position-x: 90px;
      }
    }

    @media(max-width: 1400px) {
      padding: 0 10px;

      .logo-container {
        width: 100%;

        padding: 0 30px 0 10px;

        .logo {
          width: 250px;
        }
        
       .nav-links {
          a {
            font-size: 16px;
          }          
        }

        button {
          width: 190px;
          height: 50px;        
          font-size: 18px;
        }
      }

      .description-container {
        width: 100%;
        .text-content {    
          h2 {
            font-size: 30px;
          }

          p {
            font-size: 16px;
          }
        }

        .image-container {
          background-position-x: -80px;
        }
      }
    }

    @media(max-width: 1130px) {

      .logo-container {
        justify-content: space-between;
        z-index: 1;
        padding: 0;
        margin: 0;

        .nav-links {
          display: none; 
        }

        .nav-links-mobile {
          width: 100%;
          height: 200px;
          display: flex; 
          flex-direction: column;
          justify-content: space-around;
          align-items: center;
          text-align: center;
          z-index: 3;
          position: absolute;
          top: 70px;
          left: 0;
          background-color: black;

          a {
            width: 100%;
            text-align: center;
            font-size: 20px;
            border-bottom: 2px solid #ffffff;
            margin: 0;
            padding-bottom: 10px;
          }

          a:first-child {  
            margin: 0;
          }

          a:last-child {  
            border-bottom: 0;
          }
        }

        .menu-icon {
          width: 40px;
          display: block;
          position: absolute;
          right: 10px;
        }

        button {
          display: none;
        }
      }

      .description-container {
        flex-direction: column;
        justify-content: center;
        align-items: center;

        margin-top: 50px;

        padding: 0 30px 0 10px;

        width: 100%;
        .text-content {    
          h2 {
            font-size: 30px;
            text-align: justify;
          }

          p {
            font-size: 16px;
            text-align: justify;
          }
        }

        .image-container {
          background-position:center;
          position: absolute;
          opacity: 0.2;
          top: -200px;
        }
      }
    }

    
  }
`;
